"use client";

import {
    BarChart3,
    Calendar,
    DollarSign,
    Download,
    FileText,
    Filter,
    Link,
    PieChart as PieChartIcon,
    TrendingDown,
    TrendingUp
} from 'lucide-react';
import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  type: 'income' | 'expense';
  amount: number;
  property?: string;
  unit?: string;
  vendor?: string;
  receipt?: string;
}

interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netIncome: number;
  monthlyTrend: number;
}

const sampleTransactions: Transaction[] = [
  {
    id: '1',
    date: '2024-01-01',
    description: 'Rent payment - John Smith',
    category: 'Rent',
    type: 'income',
    amount: 1200,
    property: '123 Oak Street',
    unit: 'Unit A',
  },
  {
    id: '2',
    date: '2024-01-02',
    description: 'Plumbing repair',
    category: 'Maintenance',
    type: 'expense',
    amount: -150,
    property: '123 Oak Street',
    unit: 'Unit A',
    vendor: 'Mike\'s Plumbing',
  },
  {
    id: '3',
    date: '2024-01-01',
    description: 'Rent payment - Michael Chen',
    category: 'Rent',
    type: 'income',
    amount: 1450,
    property: '456 Pine Avenue',
    unit: 'Unit 2B',
  },
  {
    id: '4',
    date: '2024-01-05',
    description: 'Property insurance',
    category: 'Insurance',
    type: 'expense',
    amount: -300,
    property: '123 Oak Street',
  },
  {
    id: '5',
    date: '2024-01-15',
    description: 'Late fee - Sarah Johnson',
    category: 'Fees',
    type: 'income',
    amount: 50,
    property: '789 Elm Street',
    unit: 'Unit 1A',
  },
];

const monthlyData = [
  { month: 'Aug', income: 12500, expenses: 3200, net: 9300 },
  { month: 'Sep', income: 13200, expenses: 2800, net: 10400 },
  { month: 'Oct', income: 12800, expenses: 4100, net: 8700 },
  { month: 'Nov', income: 13500, expenses: 2500, net: 11000 },
  { month: 'Dec', income: 14200, expenses: 3600, net: 10600 },
  { month: 'Jan', income: 14400, expenses: 2900, net: 11500 },
];

const expenseCategories = [
  { name: 'Maintenance', value: 1250, color: '#0B2240' },
  { name: 'Insurance', value: 800, color: '#0FBF9A' },
  { name: 'Utilities', value: 450, color: '#F6A623' },
  { name: 'Legal/Professional', value: 300, color: '#E74C3C' },
  { name: 'Other', value: 200, color: '#C4C6CC' },
];

export function ReportsPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [transactions, setTransactions] = useState<Transaction[]>(sampleTransactions);
  const [dateRange, setDateRange] = useState('current-month');
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Calculate financial summary
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();
  
  const filteredTransactions = transactions.filter(transaction => {
    const transactionDate = new Date(transaction.date);
    
    if (dateRange === 'current-month') {
      return transactionDate.getMonth() === currentMonth && transactionDate.getFullYear() === currentYear;
    } else if (dateRange === 'current-year') {
      return transactionDate.getFullYear() === currentYear;
    }
    return true;
  });

  const summary: FinancialSummary = {
    totalIncome: filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: Math.abs(filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)),
    netIncome: filteredTransactions.reduce((sum, t) => sum + t.amount, 0),
    monthlyTrend: 8.3, // Placeholder percentage
  };

  const handleExport = (format: 'csv' | 'pdf') => {
    // Mock export functionality
    console.log(`Exporting report as ${format.toUpperCase()}`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Reports & Bookkeeping</h1>
          <p className="text-muted-foreground">Track your financial performance and generate reports</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleExport('csv')}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={() => handleExport('pdf')}>
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="reports">P&L Reports</TabsTrigger>
          <TabsTrigger value="settings">Bank Sync</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Date Range Selector */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-month">Current Month</SelectItem>
                <SelectItem value="current-year">Current Year</SelectItem>
                <SelectItem value="all-time">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Financial Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Total Income</p>
                    <p className="text-2xl font-semibold text-success">${summary.totalIncome.toLocaleString()}</p>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="w-3 h-3" />
                      <span>+{summary.monthlyTrend}%</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Total Expenses</p>
                    <p className="text-2xl font-semibold text-destructive">${summary.totalExpenses.toLocaleString()}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <TrendingDown className="w-3 h-3" />
                      <span>-2.1%</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <TrendingDown className="w-6 h-6 text-destructive" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Net Income</p>
                    <p className="text-2xl font-semibold">${summary.netIncome.toLocaleString()}</p>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="w-3 h-3" />
                      <span>+12.5%</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Profit Margin</p>
                    <p className="text-2xl font-semibold">
                      {Math.round((summary.netIncome / summary.totalIncome) * 100)}%
                    </p>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <TrendingUp className="w-3 h-3" />
                      <span>+3.2%</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                    <PieChartIcon className="w-6 h-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Income vs Expenses Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                    <Bar dataKey="income" fill="#0FBF9A" name="Income" />
                    <Bar dataKey="expenses" fill="#E74C3C" name="Expenses" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Expense Categories */}
            <Card>
              <CardHeader>
                <CardTitle>Expense Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={expenseCategories}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {expenseCategories.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {expenseCategories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: category.color }}
                        />
                        <span>{category.name}</span>
                      </div>
                      <span className="font-medium">${category.value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="rent">Rent</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
                <SelectItem value="fees">Fees</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Date Range
              </Button>
            </div>
          </div>

          {/* Transactions Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Property</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Receipt</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{transaction.description}</p>
                          {transaction.vendor && (
                            <p className="text-xs text-muted-foreground">Vendor: {transaction.vendor}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{transaction.category}</Badge>
                      </TableCell>
                      <TableCell>
                        {transaction.property && (
                          <div>
                            <p className="text-sm">{transaction.property}</p>
                            {transaction.unit && (
                              <p className="text-xs text-muted-foreground">{transaction.unit}</p>
                            )}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={transaction.type === 'income' ? 'default' : 'secondary'}
                          className={transaction.type === 'income' ? 'bg-success text-success-foreground' : ''}
                        >
                          {transaction.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className={`font-medium ${transaction.type === 'income' ? 'text-success' : 'text-destructive'}`}>
                          {transaction.type === 'income' ? '+' : ''}${Math.abs(transaction.amount).toLocaleString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        {transaction.receipt ? (
                          <Button size="sm" variant="ghost">
                            <FileText className="w-4 h-4" />
                          </Button>
                        ) : (
                          <span className="text-muted-foreground text-sm">-</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Profit & Loss Statement</h3>
                    <p className="text-sm text-muted-foreground">Comprehensive P&L report</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    View
                  </Button>
                  <Button size="sm" className="flex-1">
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Cash Flow Statement</h3>
                    <p className="text-sm text-muted-foreground">Track cash in and out</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    View
                  </Button>
                  <Button size="sm" className="flex-1">
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Tax Summary</h3>
                    <p className="text-sm text-muted-foreground">Year-end tax report</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    View
                  </Button>
                  <Button size="sm" className="flex-1">
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Net Income Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Net Income Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Net Income']} />
                  <Line 
                    type="monotone" 
                    dataKey="net" 
                    stroke="#0FBF9A" 
                    strokeWidth={3}
                    dot={{ fill: '#0FBF9A', strokeWidth: 2, r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Bank Account Synchronization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Link className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Chase Business Checking</p>
                      <p className="text-sm text-muted-foreground">****1234 • Connected</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Sync Now</Button>
                    <Button variant="outline" size="sm">Disconnect</Button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg border-dashed">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                      <Link className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium">Add Another Account</p>
                      <p className="text-sm text-muted-foreground">Connect additional bank accounts</p>
                    </div>
                  </div>
                  <Button>Connect Account</Button>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Auto-Categorization Rules</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
                    <div>
                      <p className="font-medium">Rent Payments</p>
                      <p className="text-sm text-muted-foreground">Automatically categorize rent payments as income</p>
                    </div>
                    <Badge className="bg-success text-success-foreground">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
                    <div>
                      <p className="font-medium">Maintenance Expenses</p>
                      <p className="text-sm text-muted-foreground">Auto-categorize payments to known vendors</p>
                    </div>
                    <Badge className="bg-success text-success-foreground">Enabled</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-accent rounded-lg">
                    <div>
                      <p className="font-medium">Property Insurance</p>
                      <p className="text-sm text-muted-foreground">Categorize insurance payments automatically</p>
                    </div>
                    <Badge variant="secondary">Disabled</Badge>
                  </div>
                </div>
                <Button variant="outline">Add New Rule</Button>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Export Settings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Default Export Format</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="excel">Excel</SelectItem>
                        <SelectItem value="pdf">PDF</SelectItem>
                        <SelectItem value="quickbooks">QuickBooks</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date Range</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="current-month">Current Month</SelectItem>
                        <SelectItem value="current-year">Current Year</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}