"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SecureForm } from "@/components/secure-form"
import { CheckCircle, XCircle, Calculator, AlertTriangle, Info, DollarSign } from "lucide-react"

export default function CalculateOfferPage() {
  const [calculatorStep, setCalculatorStep] = useState<"guidelines" | "calculator" | "results">("guidelines")
  const [offerResult, setOfferResult] = useState<{
    approved: boolean
    maxAmount?: number
    maxTerm?: number
    reasons?: string[]
  } | null>(null)

  const handleCalculatorSubmit = async (formData: FormData, csrfToken: string) => {
    const monthlyGrossRevenue = Number.parseInt(formData.get("monthlyGrossRevenue") as string)
    const creditScore = Number.parseInt(formData.get("creditScore") as string)
    const timeInBusiness = Number.parseInt(formData.get("timeInBusiness") as string)
    const businessType = formData.get("businessType") as string
    const requestedAmount = Number.parseInt(formData.get("requestedAmount") as string)

    const reasons: string[] = []
    let approved = true
    let maxAmount = 0
    let maxTerm = 0

    // Basic qualification checks
    if (creditScore < 550) {
      approved = false
      reasons.push("Credit score below minimum requirement (550)")
    }

    if (timeInBusiness < 3) {
      approved = false
      reasons.push("Business must be operational for at least 3 months")
    }

    if (monthlyGrossRevenue < 4167) {
      approved = false
      reasons.push("Monthly gross revenue below minimum requirement ($4,167)")
    }

    if (approved) {
      // New approval criteria based on time in business and credit score using monthly gross revenue
      if (timeInBusiness >= 12) {
        // Over 1 year in business
        if (creditScore > 700) {
          // Credit score above 700: 1.65x monthly gross revenue, max term
          maxAmount = Math.min(50000000, monthlyGrossRevenue * 1.65)
          maxTerm = 36 // Maximum term available
        } else if (creditScore >= 600) {
          // Credit score 600-700: 1.5x monthly gross revenue, 18 months max
          maxAmount = Math.min(50000000, monthlyGrossRevenue * 1.5)
          maxTerm = 18
        } else {
          // Credit score below 600 (but above 550): 1x monthly gross revenue, 12 months max
          maxAmount = Math.min(50000000, monthlyGrossRevenue * 1.0)
          maxTerm = 12
        }
      } else {
        // Less than 1 year in business: 1.5x monthly gross revenue, 12 months max
        maxAmount = Math.min(50000000, monthlyGrossRevenue * 1.5)
        maxTerm = 12
      }

      // Additional check: requested amount shouldn't exceed calculated max
      if (requestedAmount > maxAmount) {
        approved = false
        reasons.push("Requested amount exceeds maximum approved funding based on your business profile")
      }
    }

    if (approved) {
      setOfferResult({
        approved: true,
        maxAmount: maxAmount,
        maxTerm: maxTerm,
      })
    } else {
      setOfferResult({
        approved: false,
        reasons,
      })
    }

    setCalculatorStep("results")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Calculate Your <span className="text-green-600">Funding Offer</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get an instant pre-approval estimate based on your business profile and financial criteria
          </p>
        </div>

        {calculatorStep === "guidelines" && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Pre-Approval Guidelines */}
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <CheckCircle className="h-6 w-6" />
                  Pre-Approval Guidelines
                </CardTitle>
                <CardDescription>
                  Review these criteria to understand what we look for in successful applications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      Financial Requirements
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Minimum monthly gross revenue of $4,167
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Credit score of 550 or higher
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Positive cash flow for last 3 months
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        No recent bankruptcies or liens
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                      <Info className="h-5 w-5 text-blue-600" />
                      Business Requirements
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        In business for at least 3 months
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Valid business license and registration
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Business bank account in good standing
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        Located in the United States or Canada
                      </li>
                    </ul>
                  </div>
                </div>

                <Separator />

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-800 mb-2">Funding Amounts & Terms</h4>
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-green-700">Amount Range:</span>
                      <p className="text-green-600">$5,000 - $50,000,000</p>
                    </div>
                    <div>
                      <span className="font-medium text-green-700">Factor Rates:</span>
                      <p className="text-green-600">1.08 - 1.35+</p>
                    </div>
                    <div>
                      <span className="font-medium text-green-700">Terms:</span>
                      <p className="text-green-600">3 - 36 months</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Decline Criteria */}
            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <XCircle className="h-6 w-6" />
                  Common Decline Reasons
                </CardTitle>
                <CardDescription>Understanding why applications may not be approved</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Credit & Financial Issues</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        Credit score below 550
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        Recent bankruptcy (within 2 years)
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        Excessive debt-to-income ratio
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        Negative cash flow trends
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Business Issues</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        Less than 3 months in business
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        High-risk industry (gambling, adult, etc.)
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        Insufficient revenue documentation
                      </li>
                      <li className="flex items-start gap-2">
                        <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                        Outstanding tax liens or judgments
                      </li>
                    </ul>
                  </div>
                </div>

                <Alert className="mt-6 border-amber-200 bg-amber-50">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  <AlertDescription className="text-amber-800">
                    <strong>Note:</strong> Even if you don't meet all criteria initially, we may be able to work with
                    you to improve your application or suggest alternative funding solutions.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button
                onClick={() => setCalculatorStep("calculator")}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
              >
                <Calculator className="h-5 w-5 mr-2" />
                Start Calculator
              </Button>
            </div>
          </div>
        )}

        {calculatorStep === "calculator" && (
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-6 w-6 text-green-600" />
                  Funding Calculator
                </CardTitle>
                <CardDescription>
                  Provide your business information to get an instant pre-approval estimate
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SecureForm onSubmit={handleCalculatorSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="monthlyGrossRevenue">Monthly Gross Revenue</Label>
                      <Input
                        id="monthlyGrossRevenue"
                        name="monthlyGrossRevenue"
                        type="number"
                        placeholder="8500"
                        required
                        min="0"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="requestedAmount">Requested Funding Amount</Label>
                      <Input
                        id="requestedAmount"
                        name="requestedAmount"
                        type="number"
                        placeholder="25000"
                        required
                        min="5000"
                        max="50000000"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="creditScore">Personal Credit Score</Label>
                      <Select name="creditScore" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select credit score range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="750">750+ (Excellent)</SelectItem>
                          <SelectItem value="700">700-749 (Good)</SelectItem>
                          <SelectItem value="650">650-699 (Fair)</SelectItem>
                          <SelectItem value="600">600-649 (Poor)</SelectItem>
                          <SelectItem value="550">550-599 (Very Poor)</SelectItem>
                          <SelectItem value="500">Below 550</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timeInBusiness">Time in Business (Months)</Label>
                      <Select name="timeInBusiness" required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time in business" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="36">3+ Years</SelectItem>
                          <SelectItem value="24">2-3 Years</SelectItem>
                          <SelectItem value="12">1-2 Years</SelectItem>
                          <SelectItem value="6">6-12 Months</SelectItem>
                          <SelectItem value="3">3-6 Months</SelectItem>
                          <SelectItem value="1">Less than 3 Months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessType">Business Type</Label>
                    <Select name="businessType" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your business type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="retail">Retail</SelectItem>
                        <SelectItem value="restaurant">Restaurant/Food Service</SelectItem>
                        <SelectItem value="professional-services">Professional Services</SelectItem>
                        <SelectItem value="construction">Construction</SelectItem>
                        <SelectItem value="healthcare">Healthcare</SelectItem>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="transportation">Transportation</SelectItem>
                        <SelectItem value="technology">Technology</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCalculatorStep("guidelines")}
                      className="flex-1"
                    >
                      Back to Guidelines
                    </Button>
                    <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
                      Calculate My Offer
                    </Button>
                  </div>
                </SecureForm>
              </CardContent>
            </Card>
          </div>
        )}

        {calculatorStep === "results" && offerResult && (
          <div className="max-w-2xl mx-auto">
            <Card className={offerResult.approved ? "border-green-200" : "border-red-200"}>
              <CardHeader>
                <CardTitle
                  className={`flex items-center gap-2 ${offerResult.approved ? "text-green-700" : "text-red-700"}`}
                >
                  {offerResult.approved ? <CheckCircle className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                  {offerResult.approved ? "Pre-Approved!" : "Not Pre-Approved"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {offerResult.approved ? (
                  <div className="space-y-4">
                    <div className="bg-green-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-green-800 mb-4">Your Estimated Offer</h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">
                            ${offerResult.maxAmount?.toLocaleString()}
                          </div>
                          <div className="text-sm text-green-700">Max Funding Amount</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">{offerResult.maxTerm} months</div>
                          <div className="text-sm text-green-700">Max Term</div>
                        </div>
                      </div>
                    </div>

                    <Alert className="border-blue-200 bg-blue-50">
                      <Info className="h-4 w-4 text-blue-600" />
                      <AlertDescription className="text-blue-800">
                        <strong>Important Notice:</strong> This preliminary estimate assumes a first-position funding
                        arrangement. Actual repayment terms and structures vary based on the specific program selected
                        for your business. This calculator provides an initial assessment only and does not constitute a
                        binding offer. All funding decisions are subject to our comprehensive underwriting process,
                        which includes verification of financial documents, business operations, and creditworthiness.
                        Your dedicated funding specialist will work with you to determine the most suitable program and
                        terms for your specific business needs.
                      </AlertDescription>
                    </Alert>

                    <div className="flex gap-4">
                      <Button className="flex-1 bg-green-600 hover:bg-green-700" asChild>
                        <a href="https://form.jotform.com/251754897259172" target="_blank" rel="noopener noreferrer">
                          Apply Now
                        </a>
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => {
                          setCalculatorStep("calculator")
                          setOfferResult(null)
                        }}
                      >
                        Recalculate
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-red-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-red-800 mb-4">Reasons for Decline</h3>
                      <ul className="space-y-2">
                        {offerResult.reasons?.map((reason, index) => (
                          <li key={index} className="flex items-start gap-2 text-red-700">
                            <XCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                            {reason}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Alert className="border-amber-200 bg-amber-50">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      <AlertDescription className="text-amber-800">
                        Don't worry! We may still be able to help. Contact our team to discuss alternative solutions or
                        ways to improve your application.
                      </AlertDescription>
                    </Alert>

                    <div className="flex gap-4">
                      <Button variant="outline" className="flex-1 bg-transparent">
                        Contact Our Team
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 bg-transparent"
                        onClick={() => {
                          setCalculatorStep("calculator")
                          setOfferResult(null)
                        }}
                      >
                        Try Again
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
