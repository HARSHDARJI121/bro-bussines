import { Shield, Eye, Lock, Database, Mail, Phone, MapPin } from "lucide-react";
import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PrivacyPolicy = () => {
  const lastUpdated = "January 1, 2024";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
              <Shield className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
          </p>
          <Badge variant="secondary" className="mt-4">
            Last updated: {lastUpdated}
          </Badge>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Mail className="h-6 w-6 text-primary" />
                Contact Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Company Information</h3>
                  <p className="text-muted-foreground mb-4">
                    Jenico Mart<br />
                    Mira Road, Shantinagar Sector 7<br />
                    Mumbai, Maharashtra 401107<br />
                    India
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>+91 74000356323</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-primary" />
                    <span>privacy@jenicomart.com</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Data Protection Officer</h3>
                  <p className="text-muted-foreground">
                    For any privacy-related concerns or questions, please contact our Data Protection Officer at:
                  </p>
                  <div className="mt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <span>dpo@jenicomart.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Introduction */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Eye className="h-8 w-8 text-primary" />
                  1. Introduction
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Welcome to Jenico Mart. We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                  </p>
                  <p>
                    By using our website and services, you consent to the data practices described in this policy. If you do not agree with the terms of this Privacy Policy, please do not use our services.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Information We Collect */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Database className="h-8 w-8 text-primary" />
                  2. Information We Collect
                </h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Personal Information</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Name, email address, and phone number</li>
                      <li>• Billing and shipping addresses</li>
                      <li>• Payment information (processed securely through third-party providers)</li>
                      <li>• Account credentials and preferences</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Usage Information</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Website usage patterns and preferences</li>
                      <li>• Device information and IP address</li>
                      <li>• Browser type and version</li>
                      <li>• Pages visited and time spent on our site</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3">Cookies and Tracking</h3>
                    <p className="text-muted-foreground">
                      We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie settings through your browser preferences.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* How We Use Information */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Lock className="h-8 w-8 text-primary" />
                  3. How We Use Your Information
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>We use the information we collect for the following purposes:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• To process and fulfill your orders</li>
                    <li>• To provide customer support and respond to inquiries</li>
                    <li>• To send order confirmations, shipping updates, and delivery notifications</li>
                    <li>• To improve our website, products, and services</li>
                    <li>• To send marketing communications (with your consent)</li>
                    <li>• To prevent fraud and ensure security</li>
                    <li>• To comply with legal obligations</li>
                    <li>• To analyze usage patterns and optimize user experience</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Information Sharing */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">4. Information Sharing and Disclosure</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• <strong>Service Providers:</strong> With trusted third-party vendors who assist in operating our website and conducting business</li>
                    <li>• <strong>Payment Processing:</strong> With payment processors to handle transactions securely</li>
                    <li>• <strong>Shipping Partners:</strong> With logistics companies to deliver your orders</li>
                    <li>• <strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
                    <li>• <strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
                    <li>• <strong>Consent:</strong> When you have given explicit consent for specific sharing</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Data Security */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">5. Data Security</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>We implement appropriate technical and organizational measures to protect your personal information:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• SSL encryption for data transmission</li>
                    <li>• Secure servers and databases</li>
                    <li>• Regular security audits and updates</li>
                    <li>• Access controls and authentication</li>
                    <li>• Employee training on data protection</li>
                    <li>• Incident response procedures</li>
                  </ul>
                  <p>
                    However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Your Rights */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">6. Your Rights and Choices</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>You have the following rights regarding your personal information:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• <strong>Access:</strong> Request access to your personal information</li>
                    <li>• <strong>Correction:</strong> Request correction of inaccurate information</li>
                    <li>• <strong>Deletion:</strong> Request deletion of your personal information</li>
                    <li>• <strong>Portability:</strong> Request transfer of your data to another service</li>
                    <li>• <strong>Restriction:</strong> Request limitation of processing</li>
                    <li>• <strong>Objection:</strong> Object to processing of your information</li>
                    <li>• <strong>Marketing:</strong> Opt-out of marketing communications</li>
                  </ul>
                  <p>
                    To exercise these rights, please contact us using the information provided in the Contact section.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Cookies */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">7. Cookies and Tracking Technologies</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>We use various types of cookies:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• <strong>Essential Cookies:</strong> Necessary for website functionality</li>
                    <li>• <strong>Analytics Cookies:</strong> Help us understand website usage</li>
                    <li>• <strong>Marketing Cookies:</strong> Used for targeted advertising</li>
                    <li>• <strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                  </ul>
                  <p>
                    You can manage cookie preferences through your browser settings. Note that disabling certain cookies may affect website functionality.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Third-Party Services */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">8. Third-Party Services</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Our website may contain links to third-party websites or integrate with third-party services. We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.</p>
                  <p>Third-party services we use include:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• Payment processors (Stripe, PayPal)</li>
                    <li>• Analytics services (Google Analytics)</li>
                    <li>• Email marketing platforms</li>
                    <li>• Social media platforms</li>
                    <li>• Shipping and logistics providers</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Children's Privacy */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">9. Children's Privacy</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.
                  </p>
                  <p>
                    If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* International Transfers */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">10. International Data Transfers</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Your information may be transferred to and processed in countries other than your country of residence. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards to protect your information.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Policy Updates */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">11. Changes to This Privacy Policy</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the updated policy on our website and updating the "Last Updated" date.
                  </p>
                  <p>
                    We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">12. Contact Us</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold mb-3">General Inquiries</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-primary" />
                            <span>privacy@jenicomart.com</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-primary" />
                            <span>+91 74000356323</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-3">Data Protection Officer</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-primary" />
                            <span>dpo@jenicomart.com</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span>Mira Road, Shantinagar Sector 7, Mumbai</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
