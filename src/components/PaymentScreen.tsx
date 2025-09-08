import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Separator } from "./ui/separator";
import {
  CreditCard,
  DollarSign,
  Download,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Receipt,
  Wallet,
  Building,
  Smartphone,
} from "lucide-react";

export function PaymentScreen() {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("card");
  const [selectedFee, setSelectedFee] = useState<any>(null);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);

  // Mock payment data for 200 level CS student (Second Semester 2024/2025)
  const paymentSummary = {
    totalPaid: 290500.0, // Paid so far
    totalOutstanding: 172000.0, // Pending this semester
    nextDueDate: "2025-02-28",
    totalBalance: 462500.0, // Lifetime student balance including past + present
  };

  const outstandingFees = [
    {
      id: 1,
      type: "School Fee",
      semester: "2nd Semester 2024/2025",
      amount: 125000.0,
      dueDate: "2025-02-28",
      status: "pending",
    },
    {
      id: 2,
      type: "Faculty Fee",
      semester: "2nd Semester 2024/2025",
      amount: 15000.0,
      dueDate: "2025-03-15",
      status: "pending",
    },
    {
      id: 3,
      type: "Laboratory Fee",
      semester: "2nd Semester 2024/2025",
      amount: 10000.0,
      dueDate: "2025-03-20",
      status: "pending",
    },
    {
      id: 4,
      type: "Library Fee",
      semester: "2nd Semester 2024/2025",
      amount: 5000.0,
      dueDate: "2025-03-25",
      status: "pending",
    },
    {
      id: 5,
      type: "Computer Science Departmental Fee",
      semester: "2nd Semester 2024/2025",
      amount: 8000.0,
      dueDate: "2025-03-10",
      status: "pending",
    },
    {
      id: 6,
      type: "Student Union Fee",
      semester: "2nd Semester 2024/2025",
      amount: 3000.0,
      dueDate: "2025-03-05",
      status: "pending",
    },
    {
      id: 7,
      type: "Sports/Medical Fee",
      semester: "2nd Semester 2024/2025",
      amount: 4000.0,
      dueDate: "2025-03-30",
      status: "pending",
    },
  ];

  const paymentHistory = [
    {
      id: "UMS/2024/001",
      type: "School Fee",
      semester: "1st Semester 2024/2025",
      amount: 125000.0,
      date: "2024-10-15",
      method: "Paystack",
      status: "completed",
      receipt: "REC-UMS-2024-001",
    },
    {
      id: "UMS/2024/002",
      type: "Faculty Fee",
      semester: "1st Semester 2024/2025",
      amount: 15000.0,
      date: "2024-10-20",
      method: "Bank Transfer",
      status: "completed",
      receipt: "REC-UMS-2024-002",
    },
    {
      id: "UMS/2024/003",
      type: "Laboratory Fee",
      semester: "1st Semester 2024/2025",
      amount: 10000.0,
      date: "2024-10-25",
      method: "Paystack",
      status: "completed",
      receipt: "REC-UMS-2024-003",
    },
    {
      id: "UMS/2024/004",
      type: "Library Fee",
      semester: "1st Semester 2024/2025",
      amount: 5000.0,
      date: "2024-11-01",
      method: "Bank Transfer",
      status: "completed",
      receipt: "REC-UMS-2024-004",
    },
    {
      id: "UMS/2024/005",
      type: "Computer Science Departmental Fee",
      semester: "1st Semester 2024/2025",
      amount: 8000.0,
      date: "2024-11-05",
      method: "Paystack",
      status: "completed",
      receipt: "REC-UMS-2024-005",
    },
    {
      id: "UMS/2024/006",
      type: "Student Union Fee",
      semester: "1st Semester 2024/2025",
      amount: 3000.0,
      date: "2024-11-10",
      method: "Cash Payment",
      status: "completed",
      receipt: "REC-UMS-2024-006",
    },
    {
      id: "UMS/2024/007",
      type: "Sports/Medical Fee",
      semester: "1st Semester 2024/2025",
      amount: 4000.0,
      date: "2024-11-15",
      method: "Paystack",
      status: "completed",
      receipt: "REC-UMS-2024-007",
    },
    {
      id: "UMS/2023/008",
      type: "Acceptance Fee",
      semester: "Registration 2023/2024",
      amount: 25000.0,
      date: "2023-10-01",
      method: "Bank Transfer",
      status: "completed",
      receipt: "REC-UMS-2023-001",
    },
    {
      id: "UMS/2024/009",
      type: "Registration Fee",
      semester: "200 Level 2024/2025",
      amount: 15000.0,
      date: "2024-09-15",
      method: "Paystack",
      status: "completed",
      receipt: "REC-UMS-2024-009",
    },
    {
      id: "UMS/2025/010",
      type: "Course Form Fee",
      semester: "2nd Semester 2024/2025",
      amount: 2500.0,
      date: "2025-01-10",
      method: "Paystack",
      status: "completed",
      receipt: "REC-UMS-2025-001",
    },
  ];

  const paymentMethods = [
    {
      id: "paystack",
      name: "Paystack (Card/Transfer)",
      icon: CreditCard,
      description: "Secure online payment with Visa, MasterCard, Verve or Bank Transfer",
    },
    {
      id: "bank",
      name: "Bank Transfer",
      icon: Building,
      description: "Direct transfer to university account (GTBank, FirstBank, UBA, etc.)",
    },
    {
      id: "ussd",
      name: "USSD Payment",
      icon: Smartphone,
      description: "Pay with *737# (GTBank), *894# (FirstBank), *919# (UBA)",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending</Badge>;
      case "overdue":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Overdue</Badge>;
      case "processing":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Processing</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case "overdue":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return null;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
    }).format(amount);
  };

  const handlePayment = (fee: any) => {
    setSelectedFee(fee);
    setIsPaymentDialogOpen(true);
  };

  const processPayment = () => {
    if (selectedPaymentMethod === "paystack") {
      // Mock Paystack integration
      const paystackUrl = `https://checkout.paystack.com/v2/checkout.js`;
      console.log("Redirecting to Paystack for payment of:", formatCurrency(selectedFee.amount));

      // In real implementation, you would initialize Paystack here
      // PaystackPop.setup({
      //   key: 'pk_test_your_paystack_public_key',
      //   email: 'adebayo.john@student.ums.edu.ng',
      //   amount: selectedFee.amount * 100, // Amount in kobo
      //   currency: 'NGN',
      //   ref: `UMS_${selectedFee.id}_${Date.now()}`,
      //   callback: function(response) {
      //     // Handle successful payment
      //   },
      //   onClose: function() {
      //     // Handle payment cancellation
      //   }
      // }).openIframe();

      alert(`Redirecting to Paystack for ${formatCurrency(selectedFee.amount)} payment...`);
    } else {
      console.log("Processing payment for:", selectedFee);
      console.log("Payment method:", selectedPaymentMethod);
    }

    setIsPaymentDialogOpen(false);
    setSelectedFee(null);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Payment Management</h1>
          <p className="text-muted-foreground">Manage your fees, payments, and financial records</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Statement
          </Button>
        </div>
      </div>

      {/* Payment Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              <span className="text-sm text-muted-foreground">Total Paid</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-green-600">{formatCurrency(paymentSummary.totalPaid)}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <span className="text-sm text-muted-foreground">Outstanding</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-red-600">{formatCurrency(paymentSummary.totalOutstanding)}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-muted-foreground">Next Due Date</span>
            </div>
            <div className="mt-2">
              <div className="text-lg font-semibold">{paymentSummary.nextDueDate}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Wallet className="h-4 w-4 text-purple-600" />
              <span className="text-sm text-muted-foreground">Total Balance</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold">{formatCurrency(paymentSummary.totalBalance)}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="outstanding" className="space-y-4">
        <TabsList>
          <TabsTrigger value="outstanding">Outstanding Fees</TabsTrigger>
          <TabsTrigger value="history">Payment History</TabsTrigger>
          <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          <TabsTrigger value="receipts">Receipts</TabsTrigger>
        </TabsList>

        <TabsContent value="outstanding" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Outstanding Fees</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fee Type</TableHead>
                    <TableHead>Semester</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {outstandingFees.map((fee) => (
                    <TableRow key={fee.id}>
                      <TableCell className="font-medium">{fee.type}</TableCell>
                      <TableCell>{fee.semester}</TableCell>
                      <TableCell>{formatCurrency(fee.amount)}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <span>{fee.dueDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(fee.status)}
                          {getStatusBadge(fee.status)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button size="sm" onClick={() => handlePayment(fee)}>
                          Pay Now
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment ID</TableHead>
                    <TableHead>Fee Type</TableHead>
                    <TableHead>Semester</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Receipt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paymentHistory.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.id}</TableCell>
                      <TableCell>{payment.type}</TableCell>
                      <TableCell>{payment.semester}</TableCell>
                      <TableCell>{formatCurrency(payment.amount)}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(payment.status)}
                          {getStatusBadge(payment.status)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm">
                          <Receipt className="h-3 w-3 mr-1" />
                          {payment.receipt}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="methods" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <div key={method.id} className="border rounded-lg p-4 space-y-3">
                      <div className="flex items-center space-x-3">
                        <Icon className="h-6 w-6 text-primary" />
                        <div>
                          <h4>{method.name}</h4>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Add New
                        </Button>
                        <Button variant="ghost" size="sm">
                          View Saved
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="receipts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Download Receipts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <Receipt className="h-5 w-5 text-primary" />
                      <span className="text-sm text-muted-foreground">{payment.date}</span>
                    </div>
                    <h4>{payment.type}</h4>
                    <p className="text-sm text-muted-foreground">{payment.semester}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{formatCurrency(payment.amount)}</span>
                      <Button variant="outline" size="sm">
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Payment Dialog */}
      <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Make Payment</DialogTitle>
          </DialogHeader>

          {selectedFee && (
            <div className="space-y-4">
              {/* Payment Details */}
              <div className="space-y-2">
                <h4>Payment Details</h4>
                <div className="bg-muted p-3 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>Fee Type:</span>
                    <span className="font-medium">{selectedFee.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Semester:</span>
                    <span>{selectedFee.semester}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Amount:</span>
                    <span className="font-medium">{formatCurrency(selectedFee.amount)}</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Payment Method Selection */}
              <div className="space-y-3">
                <Label>Select Payment Method</Label>
                <RadioGroup value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <div key={method.id} className="flex items-center space-x-2 border rounded p-3">
                        <RadioGroupItem value={method.id} id={method.id} />
                        <Icon className="h-4 w-4" />
                        <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                          {method.name}
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>

              {/* Payment Form */}
              {selectedPaymentMethod === "paystack" && (
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <CreditCard className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-800">Paystack Secure Payment</span>
                    </div>
                    <p className="text-xs text-blue-700">
                      You'll be redirected to Paystack's secure payment page to complete your transaction. Accepted: Visa, MasterCard, Verve, Bank
                      Transfer, USSD
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="your.email@example.com" defaultValue="adebayo.john@student.ums.edu.ng" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+234 801 234 5678" />
                  </div>
                </div>
              )}

              {selectedPaymentMethod === "bank" && (
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-medium text-green-800 mb-2">Bank Transfer Details</h4>
                    <div className="space-y-2 text-sm text-green-700">
                      <div>
                        <strong>Bank:</strong> First Bank of Nigeria
                      </div>
                      <div>
                        <strong>Account Name:</strong> University Management System
                      </div>
                      <div>
                        <strong>Account Number:</strong> 2034567890
                      </div>
                      <div>
                        <strong>Sort Code:</strong> 011151003
                      </div>
                      <div>
                        <strong>Reference:</strong> UMS/CS/200/2025/{selectedFee?.id}
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">After transfer, upload your payment receipt for verification.</p>
                </div>
              )}

              {selectedPaymentMethod === "ussd" && (
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                    <h4 className="font-medium text-purple-800 mb-2">USSD Payment Codes</h4>
                    <div className="space-y-2 text-sm text-purple-700">
                      <div>
                        <strong>GTBank:</strong> *737*1*Amount*ACCT# (2034567890)
                      </div>
                      <div>
                        <strong>FirstBank:</strong> *894*Amount*2034567890#
                      </div>
                      <div>
                        <strong>UBA:</strong> *919*4*Amount#
                      </div>
                      <div>
                        <strong>Access Bank:</strong> *901*000*Amount*2034567890#
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Follow the prompts on your phone to complete the payment.</p>
                </div>
              )}

              <div className="flex space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={processPayment} className="flex-1">
                  Pay {formatCurrency(selectedFee.amount)}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
