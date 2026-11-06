const functions = require('firebase-functions');
const admin = require('firebase-admin');
const crypto = require('crypto');

admin.initializeApp();
const db = admin.firestore();

exports.deleteProduct = functions.https.onCall(async (data, context) => {
  try {
    const { productId, category, adminPass } = data || {};
    const allowedCategories = ['electronics', 'fashion', 'home-&-garden', 'sports'];
    if (
      typeof productId !== 'string' ||
      !productId ||
      typeof category !== 'string' ||
      !allowedCategories.includes(category)
    ) {
      return { success: false, message: 'Invalid productId or category' };
    }

    if (typeof adminPass !== 'string' || !adminPass) {
      return { success: false, message: 'Missing admin password' };
    }

    // Verify admin password hash stored in Firestore
    const cfgRef = db.doc('admin/config');
    const cfgSnap = await cfgRef.get();
    if (!cfgSnap.exists) {
      return { success: false, message: 'Admin config not found' };
    }
    const cfg = cfgSnap.data();
    const hashed = crypto.createHash('sha256').update(adminPass).digest('hex');
    if (cfg.passwordHash !== hashed) {
      return { success: false, message: 'Invalid admin password' };
    }

    const prodRef = db.doc(`products/${category}/items/${productId}`);
    const productSnap = await prodRef.get();
    if (!productSnap.exists) {
      return { success: false, message: 'Product not found' };
    }

    await prodRef.delete();

    // Remove from all users' carts and wishlists
    const usersSnap = await db.collection('users').get();
    let batch = db.batch();
    let operations = 0;
    const commitBatch = async () => {
      if (operations === 0) return;
      await batch.commit();
      batch = db.batch();
      operations = 0;
    };

    for (const userDoc of usersSnap.docs) {
      const uid = userDoc.id;
      batch.delete(db.doc(`users/${uid}/cart/${productId}`));
      batch.delete(db.doc(`users/${uid}/wishlist/${productId}`));
      operations += 2;
      if (operations >= 400) await commitBatch();
    }

    await commitBatch();

    return { success: true };
  } catch (err) {
    console.error('deleteProduct error:', err);
    return { success: false, message: err.message || 'Unknown error' };
  }
});
