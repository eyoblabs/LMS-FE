'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  CreditCard, Download, History, AlertCircle, CheckCircle2,
  Clock, ChevronRight, Plus, Filter, Search
} from 'lucide-react'
import { Input } from '@/components/ui/input'

const paymentMethods = [
  { id: 1, type: 'credit_card', last4: '4242', brand: 'Visa', expiry: '12/25', isDefault: true },
  { id: 2, type: 'credit_card', last4: '5678', brand: 'Mastercard', expiry: '08/26', isDefault: false },
]

const transactionHistory = [
  {
    id: 1,
    description: 'Scripture Studies Course Enrollment',
    amount: 29.99,
    status: 'completed',
    date: '2024-01-15',
    method: 'Visa ****4242',
  },
  {
    id: 2,
    description: 'Liturgy Premium Course',
    amount: 49.99,
    status: 'completed',
    date: '2024-01-10',
    method: 'Mastercard ****5678',
  },
  {
    id: 3,
    description: 'Church History Bundle',
    amount: 79.99,
    status: 'completed',
    date: '2024-01-05',
    method: 'Visa ****4242',
  },
  {
    id: 4,
    description: 'Theology Masterclass',
    amount: 99.99,
    status: 'pending',
    date: '2024-01-01',
    method: 'Visa ****4242',
  },
]

const subscriptionPlans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 9.99,
    period: '/month',
    description: 'Perfect for beginners',
    features: [
      'Access to basic courses',
      'Limited live sessions',
      '5 course limit',
      'Community forum access',
    ],
    current: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29.99,
    period: '/month',
    description: 'For serious learners',
    features: [
      'Unlimited course access',
      'All live sessions',
      'Unlimited learning',
      'Priority support',
      'Certificate downloads',
      'Ad-free experience',
    ],
    current: false,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For organizations',
    features: [
      'Custom learning paths',
      'Team management',
      'Advanced analytics',
      'API access',
      'Dedicated support',
    ],
    current: false,
  },
]

const invoices = [
  { id: 'INV-001', date: '2024-01-15', amount: '$29.99', status: 'paid', course: 'Scripture Studies' },
  { id: 'INV-002', date: '2024-01-10', amount: '$49.99', status: 'paid', course: 'Liturgy Premium' },
  { id: 'INV-003', date: '2024-01-05', amount: '$79.99', status: 'paid', course: 'Church History Bundle' },
]

export default function PaymentsPage() {
  const [activeTab, setActiveTab] = useState('overview')
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Payments & Billing</h1>
          <p className="text-foreground/60">Manage payment methods and subscriptions</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-background/50 border border-border">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscriptions</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-8">
          {/* Billing Summary */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 border-border space-y-4">
              <p className="text-sm text-foreground/60 flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                Current Subscription
              </p>
              <div>
                <p className="text-3xl font-bold">Basic Plan</p>
                <p className="text-sm text-[#d9a441] mt-1">$9.99/month</p>
              </div>
              <Button className="w-full bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                Upgrade Plan
              </Button>
            </Card>

            <Card className="p-6 border-border space-y-4">
              <p className="text-sm text-foreground/60 flex items-center gap-2">
                <History className="w-4 h-4" />
                Total Spent
              </p>
              <div>
                <p className="text-3xl font-bold">$259.96</p>
                <p className="text-sm text-foreground/60 mt-1">5 transactions</p>
              </div>
              <Button variant="outline">View History</Button>
            </Card>

            <Card className="p-6 border-border space-y-4">
              <p className="text-sm text-foreground/60 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Next Billing
              </p>
              <div>
                <p className="text-3xl font-bold">Feb 15</p>
                <p className="text-sm text-green-500 mt-1">$9.99 will be charged</p>
              </div>
              <Button variant="outline">Manage Billing</Button>
            </Card>
          </div>

          {/* Recent Transactions */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Recent Transactions</h3>
            <div className="space-y-2">
              {transactionHistory.slice(0, 3).map((transaction) => (
                <Card key={transaction.id} className="p-4 border-border hover:border-[#d9a441]/50 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#d9a441]/10 flex items-center justify-center">
                        {transaction.status === 'completed' ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <Clock className="w-5 h-5 text-orange-500" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-xs text-foreground/60">{transaction.method}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${transaction.amount.toFixed(2)}</p>
                      <p className="text-xs text-foreground/60">{transaction.date}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Payment Methods Tab */}
        <TabsContent value="methods" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Saved Payment Methods</h3>
              <Button className="bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Payment Method
              </Button>
            </div>

            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <Card key={method.id} className={`p-6 border-2 transition-all duration-300 cursor-pointer ${
                  method.isDefault
                    ? 'border-[#d9a441] bg-[#d9a441]/5'
                    : 'border-border hover:border-[#d9a441]/50'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
                        {method.brand === 'Visa' ? 'VISA' : 'MC'}
                      </div>
                      <div>
                        <p className="font-semibold">{method.brand} ending in {method.last4}</p>
                        <p className="text-sm text-foreground/60">Expires {method.expiry}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {method.isDefault && (
                        <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-semibold">
                          Default
                        </span>
                      )}
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm" className="hover:border-red-500/50 hover:text-red-500">
                        Remove
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Subscriptions Tab */}
        <TabsContent value="subscriptions" className="space-y-6">
          <div className="space-y-6">
            <h3 className="font-semibold text-lg">Choose Your Plan</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {subscriptionPlans.map((plan) => (
                <Card key={plan.id} className={`p-8 border-2 transition-all duration-300 hover:shadow-lg ${
                  plan.current
                    ? 'border-[#d9a441] bg-[#d9a441]/5'
                    : 'border-border hover:border-[#d9a441]/50'
                }`}>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-2xl font-bold mb-2">{plan.name}</h4>
                      <p className="text-sm text-foreground/60 mb-4">{plan.description}</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold">{plan.price}</span>
                        <span className="text-foreground/60">{plan.period}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#d9a441] flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {plan.current ? (
                      <Button disabled className="w-full border-[#d9a441]">
                        Current Plan
                      </Button>
                    ) : (
                      <Button className="w-full bg-gradient-to-r from-[#d9a441] to-[#c89a2e] text-foreground">
                        Upgrade to {plan.name}
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Invoices Tab */}
        <TabsContent value="invoices" className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-foreground/50" />
                <Input
                  placeholder="Search invoices..."
                  className="pl-10 bg-background/50 border-border"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>

            <div className="space-y-3">
              {invoices.map((invoice) => (
                <Card key={invoice.id} className="p-4 border-border hover:border-[#d9a441]/50 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{invoice.id}</p>
                      <p className="text-sm text-foreground/60">{invoice.course}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{invoice.amount}</p>
                      <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-green-500/10 text-green-500 mt-1">
                        {invoice.status}
                      </span>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
