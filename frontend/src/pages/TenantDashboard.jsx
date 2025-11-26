import React from 'react';
import { Home, MessageSquare, Wrench, FileText, DollarSign, Calendar, Bell, Search, MapPin, TrendingUp } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';

const TenantDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation Bar */}
      <nav className="bg-background/80 backdrop-blur-lg border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Home className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Tenant Portal</h1>
                <p className="text-xs text-muted-foreground">Welcome back, Alex!</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-foreground hover:bg-accent rounded-lg transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
              </button>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                AT
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-background">
        
        {/* Quick Stats Banner */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium mb-1">Rent Due</p>
                <h3 className="text-3xl font-bold">$1,850</h3>
                <p className="text-blue-100 text-xs mt-2">Due in 5 days</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium mb-1">Lease Days Left</p>
                <h3 className="text-3xl font-bold">127</h3>
                <p className="text-green-100 text-xs mt-2">Expires May 15, 2026</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-orange-100 text-sm font-medium mb-1">Open Requests</p>
                <h3 className="text-3xl font-bold">2</h3>
                <p className="text-orange-100 text-xs mt-2">1 in progress</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Wrench className="w-6 h-6" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Messages</p>
                <h3 className="text-3xl font-bold">4</h3>
                <p className="text-purple-100 text-xs mt-2">2 unread</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6" />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Grid Layout - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Wider */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Current Property Card */}
            <Card className="overflow-hidden border shadow-lg">
              <div className="relative h-48 bg-gradient-to-r from-chart-1 via-chart-2 to-chart-3">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">Sunset Valley Apartments</h2>
                      <div className="flex items-center gap-2 text-white/90">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">Unit 205, 1234 Oak Street, San Francisco, CA</span>
                      </div>
                    </div>
                    <Badge className="bg-green-500 text-white border-0">Active Lease</Badge>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-foreground">2</p>
                    <p className="text-xs text-muted-foreground">Bedrooms</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-foreground">2</p>
                    <p className="text-xs text-muted-foreground">Bathrooms</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-foreground">950</p>
                    <p className="text-xs text-muted-foreground">Sq. Ft.</p>
                  </div>
                </div>
                <Button className="w-full">
                  View Property Details
                </Button>
              </div>
            </Card>

            {/* Rent Payment Status */}
            <Card className="p-6 border shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-primary" />
                  Rent Payment Status
                </h3>
                <Badge variant="secondary">Upcoming</Badge>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div>
                    <p className="font-semibold text-foreground">December 2025 Rent</p>
                    <p className="text-sm text-muted-foreground">Due: December 1, 2025</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">$1,850</p>
                    <Button size="sm" className="mt-2">Pay Now</Button>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Payment History</h4>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-foreground">November 2025</p>
                          <p className="text-xs text-muted-foreground">Paid on Nov 1, 2025</p>
                        </div>
                      </div>
                      <p className="font-semibold text-foreground">$1,850</p>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                        <div>
                          <p className="text-sm font-medium text-foreground">October 2025</p>
                          <p className="text-xs text-muted-foreground">Paid on Oct 1, 2025</p>
                        </div>
                      </div>
                      <p className="font-semibold text-foreground">$1,850</p>
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full mt-3">
                    View All Payments
                  </Button>
                </div>
              </div>
            </Card>

            {/* Maintenance Requests */}
            <Card className="p-6 border shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Wrench className="w-5 h-5 text-primary" />
                  Maintenance Requests
                </h3>
                <Button size="sm">
                  New Request
                </Button>
              </div>

              <div className="space-y-3">
                <div className="p-4 border bg-accent rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className="text-xs">In Progress</Badge>
                        <span className="text-xs text-muted-foreground">#MR-1204</span>
                      </div>
                      <h4 className="font-semibold text-foreground">Kitchen Faucet Leak</h4>
                      <p className="text-sm text-muted-foreground mt-1">Water dripping from kitchen sink faucet handle</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-muted-foreground">Submitted: Nov 20, 2025</span>
                    <span className="text-xs font-medium text-primary">Technician assigned</span>
                  </div>
                </div>

                <div className="p-4 border bg-muted rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary" className="text-xs">Pending</Badge>
                        <span className="text-xs text-muted-foreground">#MR-1198</span>
                      </div>
                      <h4 className="font-semibold text-foreground">AC Filter Replacement</h4>
                      <p className="text-sm text-muted-foreground mt-1">Regular maintenance - filter needs replacement</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-muted-foreground">Submitted: Nov 18, 2025</span>
                    <span className="text-xs font-medium text-muted-foreground">Awaiting review</span>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  View All Requests
                </Button>
              </div>
            </Card>

          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            
            {/* Quick Actions */}
            <Card className="p-6 border shadow-lg">
              <h3 className="text-lg font-bold text-foreground mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button className="w-full justify-start">
                  <DollarSign className="w-4 h-4 mr-2" />
                  Pay Rent
                </Button>
                <Button className="w-full justify-start" variant="secondary">
                  <Wrench className="w-4 h-4 mr-2" />
                  Report Issue
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message Landlord
                </Button>
                <Button className="w-full justify-start" variant="ghost">
                  <FileText className="w-4 h-4 mr-2" />
                  View Documents
                </Button>
              </div>
            </Card>

            {/* Recent Messages */}
            <Card className="p-6 border shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Messages
                </h3>
                <Badge variant="destructive">2</Badge>
              </div>
              
              <div className="space-y-3">
                <div className="p-3 bg-accent border rounded-lg cursor-pointer hover:bg-accent/80 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm">
                      JD
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-sm text-foreground">John Davis</p>
                        <span className="text-xs text-muted-foreground">2h ago</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">The plumber will arrive tomorrow at 2 PM</p>
                      <div className="w-2 h-2 bg-primary rounded-full mt-1"></div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg cursor-pointer hover:bg-muted/80 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-secondary-foreground font-semibold text-sm">
                      PM
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-sm text-foreground">Property Mgmt</p>
                        <span className="text-xs text-muted-foreground">1d ago</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">Reminder: Rent is due in 5 days</p>
                    </div>
                  </div>
                </div>

                <Button variant="ghost" className="w-full">
                  View All Messages
                </Button>
              </div>
            </Card>

            {/* Lease Progress */}
            <Card className="p-6 border shadow-lg">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Lease Timeline
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Lease Progress</span>
                    <span className="text-sm font-bold text-foreground">65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">238 of 365 days completed</p>
                </div>

                <div className="pt-4 border-t border-border space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Lease Start</p>
                      <p className="text-xs text-muted-foreground">January 1, 2025</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Current</p>
                      <p className="text-xs text-muted-foreground">November 26, 2025</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Lease End</p>
                      <p className="text-xs text-muted-foreground">December 31, 2025</p>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full mt-4">
                  Renewal Options
                </Button>
              </div>
            </Card>

            {/* Important Documents */}
            <Card className="p-6 border shadow-lg">
              <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Documents
              </h3>
              
              <div className="space-y-2">
                <div className="p-3 bg-muted rounded-lg hover:bg-accent transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-chart-1/20 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-chart-1" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Lease Agreement</p>
                        <p className="text-xs text-muted-foreground">PDF • 245 KB</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg hover:bg-accent transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-chart-2/20 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-chart-2" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Move-in Checklist</p>
                        <p className="text-xs text-muted-foreground">PDF • 189 KB</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg hover:bg-accent transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-chart-3/20 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-chart-3" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Rent Receipts</p>
                        <p className="text-xs text-muted-foreground">PDF • 156 KB</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Button variant="ghost" className="w-full mt-2">
                  View All Documents
                </Button>
              </div>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantDashboard;
