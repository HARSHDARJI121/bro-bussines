import { FileText, Scale, Shield, AlertTriangle, Mail, Phone, MapPin } from "lucide-react";
import Header from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const TermsOfService = () => {
  const lastUpdated = "January 1, 2024";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
              <FileText className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold mb-6">Terms of Service</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Please read these terms and conditions carefully before using our website and services.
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
                <Scale className="h-6 w-6 text-primary" />
                Company Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-2">Business Details</h3>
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
                    <span>legal@jenicomart.com</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Legal Contact</h3>
                  <p className="text-muted-foreground">
                    For any legal inquiries or concerns regarding these terms, please contact our legal department:
                  </p>
                  <div className="mt-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Mail className="h-4 w-4 text-primary" />
                      <span>legal@jenicomart.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            
            {/* Acceptance of Terms */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Shield className="h-8 w-8 text-primary" />
                  1. Acceptance of Terms
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    By accessing and using the Jenico Mart website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                  </p>
                  <p>
                    These Terms of Service ("Terms") govern your use of our website located at jenicomart.com and our mobile applications (collectively, the "Service") operated by Jenico Mart ("us", "we", or "our").
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Use License */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">2. Use License</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Permission is granted to temporarily download one copy of the materials on Jenico Mart's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• Modify or copy the materials</li>
                    <li>• Use the materials for any commercial purpose or for any public display</li>
                    <li>• Attempt to reverse engineer any software contained on the website</li>
                    <li>• Remove any copyright or other proprietary notations from the materials</li>
                  </ul>
                  <p>
                    This license shall automatically terminate if you violate any of these restrictions and may be terminated by Jenico Mart at any time.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* User Accounts */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">3. User Accounts</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• Maintaining the confidentiality of your account and password</li>
                    <li>• All activities that occur under your account</li>
                    <li>• Notifying us immediately of any unauthorized use of your account</li>
                    <li>• Ensuring your account information remains accurate and up-to-date</li>
                  </ul>
                  <p>
                    We reserve the right to suspend or terminate accounts that violate these terms or engage in fraudulent activity.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Product Information */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">4. Product Information and Pricing</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>We strive to provide accurate product information, but we do not warrant that product descriptions or other content is accurate, complete, reliable, or error-free.</p>
                  <ul className="space-y-2 ml-4">
                    <li>• Product images are for illustrative purposes and may not reflect exact appearance</li>
                    <li>• Prices are subject to change without notice</li>
                    <li>• Product availability is subject to stock levels</li>
                    <li>• We reserve the right to limit quantities and refuse orders</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Orders and Payment */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">5. Orders and Payment</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>When you place an order through our Service:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• You represent that you are legally capable of entering into binding contracts</li>
                    <li>• All orders are subject to acceptance and availability</li>
                    <li>• Payment must be received before order processing begins</li>
                    <li>• We accept various payment methods as displayed during checkout</li>
                    <li>• You are responsible for all applicable taxes and fees</li>
                  </ul>
                  <p>
                    We reserve the right to refuse or cancel your order at any time for certain reasons including but not limited to: product or service availability, errors in the description or price, or error in your order.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Shipping and Delivery */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">6. Shipping and Delivery</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Shipping terms and conditions:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• Delivery times are estimates and not guaranteed</li>
                    <li>• Risk of loss transfers to you upon delivery</li>
                    <li>• You are responsible for providing accurate shipping addresses</li>
                    <li>• Additional charges may apply for remote or special delivery locations</li>
                    <li>• We are not liable for delays caused by shipping carriers</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Returns and Refunds */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">7. Returns and Refunds</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>Our return policy includes:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• 30-day return window for most items</li>
                    <li>• Items must be in original condition with packaging</li>
                    <li>• Return shipping costs are the customer's responsibility unless defective</li>
                    <li>• Refunds will be processed within 5-7 business days</li>
                    <li>• Some items may be excluded from returns (e.g., personalized items)</li>
                  </ul>
                  <p>
                    To initiate a return, please contact our customer service team with your order number and reason for return.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Prohibited Uses */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <AlertTriangle className="h-8 w-8 text-primary" />
                  8. Prohibited Uses
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>You may not use our Service:</p>
                  <ul className="space-y-2 ml-4">
                    <li>• For any unlawful purpose or to solicit others to perform unlawful acts</li>
                    <li>• To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                    <li>• To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                    <li>• To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                    <li>• To submit false or misleading information</li>
                    <li>• To upload or transmit viruses or any other type of malicious code</li>
                    <li>• To spam, phish, pharm, pretext, spider, crawl, or scrape</li>
                    <li>• For any obscene or immoral purpose</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Intellectual Property */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">9. Intellectual Property Rights</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    The Service and its original content, features, and functionality are and will remain the exclusive property of Jenico Mart and its licensors. The Service is protected by copyright, trademark, and other laws.
                  </p>
                  <p>
                    Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent. All other trademarks not owned by us that appear on the Service are the property of their respective owners.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Policy */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">10. Privacy Policy</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, to understand our practices.
                  </p>
                  <p>
                    By using our Service, you agree to the collection and use of information in accordance with our Privacy Policy.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Disclaimer */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">11. Disclaimer</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    The information on this website is provided on an "as is" basis. To the fullest extent permitted by law, Jenico Mart:
                  </p>
                  <ul className="space-y-2 ml-4">
                    <li>• Excludes all representations and warranties relating to this website and its contents</li>
                    <li>• Excludes all liability for damages arising out of or in connection with your use of this website</li>
                    <li>• Does not warrant that the website will be constantly available or available at all</li>
                    <li>• Does not warrant that the information on this website is complete, true, accurate, or non-misleading</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Limitation of Liability */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">12. Limitation of Liability</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    In no event shall Jenico Mart, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the Service.
                  </p>
                  <p>
                    Our total liability to you for all damages shall not exceed the amount you paid us in the 12 months preceding the claim.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Governing Law */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">13. Governing Law</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    These Terms shall be interpreted and governed by the laws of India, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of the Service shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra, India.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Changes to Terms */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">14. Changes to Terms</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.
                  </p>
                  <p>
                    By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Severability */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">15. Severability</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6">16. Contact Information</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="bg-muted/50 rounded-lg p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold mb-3">General Inquiries</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4 text-primary" />
                            <span>legal@jenicomart.com</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-primary" />
                            <span>+91 74000356323</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold mb-3">Business Address</h3>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span>Mira Road, Shantinagar Sector 7, Mumbai, Maharashtra 401107, India</span>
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

export default TermsOfService;
