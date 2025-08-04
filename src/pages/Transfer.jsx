import { useState } from "react";
import { ArrowLeftRight, Shield, CheckCircle, User, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Transfer = () => {
  const [transferType, setTransferType] = useState("internal");
  const [amount, setAmount] = useState("");
  const [fromAccount, setFromAccount] = useState("");
  const [toAccount, setToAccount] = useState("");

  const myAccounts = [
    { id: "checking", name: "Checking Account", balance: 12549.32, number: "****1234" },
    { id: "savings", name: "Savings Account", balance: 8923.67, number: "****5678" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <a href="/dashboard">← Back</a>
            </Button>
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">SecureBank</span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Transfer Money</h1>
          <p className="text-muted-foreground">Send money securely between accounts</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Transfer Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowLeftRight className="h-5 w-5" />
                  New Transfer
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={transferType} onValueChange={setTransferType} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="internal">Between My Accounts</TabsTrigger>
                    <TabsTrigger value="external">To Another Person</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="internal" className="space-y-6 mt-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="fromAccount">From Account</Label>
                        <Select value={fromAccount} onValueChange={setFromAccount}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select source account" />
                          </SelectTrigger>
                          <SelectContent>
                            {myAccounts.map((account) => (
                              <SelectItem key={account.id} value={account.id}>
                                <div className="flex items-center justify-between w-full">
                                  <span>{account.name}</span>
                                  <span className="text-muted-foreground ml-2">{account.number}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="toAccount">To Account</Label>
                        <Select value={toAccount} onValueChange={setToAccount}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select destination account" />
                          </SelectTrigger>
                          <SelectContent>
                            {myAccounts.map((account) => (
                              <SelectItem key={account.id} value={account.id}>
                                <div className="flex items-center justify-between w-full">
                                  <span>{account.name}</span>
                                  <span className="text-muted-foreground ml-2">{account.number}</span>
                                </div>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="amount">Amount</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-muted-foreground">$</span>
                        <Input
                          id="amount"
                          type="number"
                          placeholder="0.00"
                          className="pl-8"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="memo">Memo (Optional)</Label>
                      <Textarea
                        id="memo"
                        placeholder="Add a note for this transfer"
                        className="resize-none"
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="external" className="space-y-6 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="fromAccountExt">From Account</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select source account" />
                        </SelectTrigger>
                        <SelectContent>
                          {myAccounts.map((account) => (
                            <SelectItem key={account.id} value={account.id}>
                              <div className="flex items-center justify-between w-full">
                                <span>{account.name}</span>
                                <span className="text-muted-foreground ml-2">{account.number}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="recipientName">Recipient Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="recipientName"
                            placeholder="Enter recipient's name"
                            className="pl-10"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="recipientEmail">Recipient Email</Label>
                        <Input
                          id="recipientEmail"
                          type="email"
                          placeholder="recipient@example.com"
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="bankName">Bank Name</Label>
                        <div className="relative">
                          <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="bankName"
                            placeholder="Enter bank name"
                            className="pl-10"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="routingNumber">Routing Number</Label>
                        <Input
                          id="routingNumber"
                          placeholder="123456789"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="accountNumber">Account Number</Label>
                      <Input
                        id="accountNumber"
                        placeholder="Enter account number"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="amountExt">Amount</Label>
                      <div className="relative">
                        <span className="absolute left-3 top-3 text-muted-foreground">$</span>
                        <Input
                          id="amountExt"
                          type="number"
                          placeholder="0.00"
                          className="pl-8"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="memoExt">Memo (Optional)</Label>
                      <Textarea
                        id="memoExt"
                        placeholder="Add a note for this transfer"
                        className="resize-none"
                      />
                    </div>
                  </TabsContent>
                </Tabs>
                
                <div className="flex gap-4 mt-8">
                  <Button variant="outline" className="flex-1">
                    Cancel
                  </Button>
                  <Button variant="banking" className="flex-1">
                    Review Transfer
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Transfer Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Transfer Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {amount && fromAccount && toAccount ? (
                  <>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount</span>
                        <span className="font-bold">${amount || "0.00"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Transfer Fee</span>
                        <span className="font-bold text-accent">Free</span>
                      </div>
                      <div className="border-t pt-3">
                        <div className="flex justify-between">
                          <span className="font-medium">Total</span>
                          <span className="font-bold">${amount || "0.00"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <CheckCircle className="h-4 w-4" />
                        Estimated delivery
                      </div>
                      <div className="font-medium">
                        {transferType === "internal" ? "Instant" : "1-3 business days"}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    Fill out the transfer details to see summary
                  </div>
                )}
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Notice
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                  <span>All transfers are protected by 256-bit SSL encryption</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                  <span>Two-factor authentication required for external transfers</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-accent mt-0.5" />
                  <span>Fraud monitoring active on all transactions</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transfer;