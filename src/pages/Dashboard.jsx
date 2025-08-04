import { useState } from "react";
import { 
  CreditCard, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Plus, 
  MoreHorizontal,
  Bell,
  Settings,
  LogOut,
  Shield,
  DollarSign,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  const [selectedAccount, setSelectedAccount] = useState("checking");

  const accounts = [
    { id: "checking", name: "Checking Account", balance: 12549.32, type: "Primary" },
    { id: "savings", name: "Savings Account", balance: 8923.67, type: "High Yield" },
    { id: "credit", name: "Credit Card", balance: -2456.78, type: "Platinum" }
  ];

  const recentTransactions = [
    { id: 1, description: "Grocery Store", amount: -89.32, date: "Today", type: "expense" },
    { id: 2, description: "Salary Deposit", amount: 3500.00, date: "Yesterday", type: "income" },
    { id: 3, description: "Netflix Subscription", amount: -15.99, date: "2 days ago", type: "expense" },
    { id: 4, description: "Transfer to Savings", amount: -500.00, date: "3 days ago", type: "transfer" },
    { id: 5, description: "Refund - Amazon", amount: 45.67, date: "1 week ago", type: "income" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">SecureBank</span>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
            <Avatar>
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <Button variant="ghost" size="icon">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, John!</h1>
          <p className="text-muted-foreground">Here's what's happening with your accounts today.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Account Overview */}
            <div className="grid md:grid-cols-3 gap-6">
              {accounts.map((account) => (
                <Card 
                  key={account.id} 
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedAccount === account.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedAccount(account.id)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">{account.name}</CardTitle>
                      <Badge variant="secondary" className="text-xs">{account.type}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold mb-1">
                      {account.balance < 0 ? '-' : ''}${Math.abs(account.balance).toLocaleString('en-US', {minimumFractionDigits: 2})}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {account.id === 'credit' ? 'Available Credit' : 'Available Balance'}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <ArrowUpRight className="h-5 w-5" />
                    Transfer
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <DollarSign className="h-5 w-5" />
                    Pay Bills
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Plus className="h-5 w-5" />
                    Deposit
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <CreditCard className="h-5 w-5" />
                    Cards
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Transactions</CardTitle>
                  <Button variant="outline" size="sm">View All</Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-full ${
                          transaction.type === 'income' ? 'bg-accent/20 text-accent' :
                          transaction.type === 'expense' ? 'bg-destructive/20 text-destructive' :
                          'bg-primary/20 text-primary'
                        }`}>
                          {transaction.type === 'income' ? <ArrowDownLeft className="h-4 w-4" /> :
                           transaction.type === 'expense' ? <ArrowUpRight className="h-4 w-4" /> :
                           <ArrowUpRight className="h-4 w-4" />}
                        </div>
                        <div>
                          <div className="font-medium">{transaction.description}</div>
                          <div className="text-sm text-muted-foreground">{transaction.date}</div>
                        </div>
                      </div>
                      <div className={`font-bold ${
                        transaction.amount > 0 ? 'text-accent' : 'text-foreground'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Account Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Balance</span>
                  <span className="font-bold text-accent">$19,016.21</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly Income</span>
                  <span className="font-bold">$7,250.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monthly Expenses</span>
                  <span className="font-bold text-destructive">-$4,180.32</span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex justify-between">
                    <span className="font-medium">Net Income</span>
                    <span className="font-bold text-accent">+$3,069.68</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Two-Factor Auth</span>
                  <Badge variant="default">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Login Alerts</span>
                  <Badge variant="default">Enabled</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Device Trust</span>
                  <Badge variant="secondary">Verified</Badge>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">
                  Security Settings
                </Button>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle>Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm p-3 bg-primary/10 rounded-lg">
                  <div className="font-medium">Payment Due Soon</div>
                  <div className="text-muted-foreground">Credit card payment due in 3 days</div>
                </div>
                <div className="text-sm p-3 bg-accent/10 rounded-lg">
                  <div className="font-medium">Savings Goal</div>
                  <div className="text-muted-foreground">You're 80% towards your vacation fund!</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;