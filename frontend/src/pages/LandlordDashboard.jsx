import React from 'react';
import { Building2, Users, DollarSign, TrendingUp, Plus, Search, Filter, MoreVertical, Eye, Edit, Trash2, CheckCircle, Clock, AlertCircle, MapPin, Bed, Bath, Square } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';

const LandlordDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation Bar */}
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Landlord Portal</h1>
                <p className="text-xs text-muted-foreground">Property Management Hub</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                Add Property
              </Button>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                JD
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Analytics Cards Grid - 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Total Properties</p>
                <h3 className="text-3xl font-bold text-foreground">12</h3>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3 h-3 text-chart-2" />
                  <span className="text-xs text-chart-2 font-medium">+2 this month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Active Tenants</p>
                <h3 className="text-3xl font-bold text-foreground">28</h3>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-xs text-muted-foreground">9 properties occupied</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-chart-1/10 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-chart-1" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Monthly Revenue</p>
                <h3 className="text-3xl font-bold text-foreground">$42.5K</h3>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp className="w-3 h-3 text-chart-2" />
                  <span className="text-xs text-chart-2 font-medium">+12% vs last month</span>
                </div>
              </div>
              <div className="w-12 h-12 bg-chart-2/10 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-chart-2" />
              </div>
            </div>
          </Card>

          <Card className="p-6 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Occupancy Rate</p>
                <h3 className="text-3xl font-bold text-foreground">92%</h3>
                <Progress value={92} className="h-1.5 mt-3" />
              </div>
              <div className="w-12 h-12 bg-chart-3/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-chart-3" />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Content Grid - 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Property Listings (Wider) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Properties List */}
            <Card className="border shadow-sm">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">My Properties</h3>
                    <p className="text-sm text-muted-foreground">Manage your property portfolio</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-border">
                {/* Property Item 1 */}
                <div className="p-4 hover:bg-accent transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      <div className="w-full h-full bg-gradient-to-br from-chart-1 to-chart-2 flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">Sunset Valley Apartments</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">1234 Oak Street, San Francisco, CA</span>
                          </div>
                        </div>
                        <Badge className="ml-2">Active</Badge>
                      </div>
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Bed className="w-3 h-3" />
                          <span>2 Bed</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Bath className="w-3 h-3" />
                          <span>2 Bath</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Square className="w-3 h-3" />
                          <span>950 sq ft</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-foreground">$1,850</span>
                          <span className="text-sm text-muted-foreground">/month</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Property Item 2 */}
                <div className="p-4 hover:bg-accent transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      <div className="w-full h-full bg-gradient-to-br from-chart-2 to-chart-3 flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">Downtown Loft 302</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">890 Market Street, San Francisco, CA</span>
                          </div>
                        </div>
                        <Badge variant="secondary">Vacant</Badge>
                      </div>
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Bed className="w-3 h-3" />
                          <span>1 Bed</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Bath className="w-3 h-3" />
                          <span>1 Bath</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Square className="w-3 h-3" />
                          <span>720 sq ft</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-foreground">$1,450</span>
                          <span className="text-sm text-muted-foreground">/month</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Property Item 3 */}
                <div className="p-4 hover:bg-accent transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      <div className="w-full h-full bg-gradient-to-br from-chart-3 to-chart-4 flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">Garden View Residence</h4>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <MapPin className="w-3 h-3" />
                            <span className="truncate">456 Pine Avenue, San Francisco, CA</span>
                          </div>
                        </div>
                        <Badge>Active</Badge>
                      </div>
                      <div className="flex items-center gap-4 mb-3">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Bed className="w-3 h-3" />
                          <span>3 Bed</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Bath className="w-3 h-3" />
                          <span>2.5 Bath</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Square className="w-3 h-3" />
                          <span>1200 sq ft</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-2xl font-bold text-foreground">$2,400</span>
                          <span className="text-sm text-muted-foreground">/month</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-border">
                <Button variant="outline" className="w-full">
                  View All Properties (12)
                </Button>
              </div>
            </Card>

            {/* Recent Payments */}
            <Card className="border shadow-sm">
              <div className="p-6 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Recent Payments</h3>
                    <p className="text-sm text-muted-foreground">Track incoming rent payments</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-chart-2/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-chart-2" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Sarah Johnson</p>
                        <p className="text-sm text-muted-foreground">Sunset Valley Apartments - Unit 205</p>
                        <p className="text-xs text-muted-foreground mt-1">Nov 1, 2025 • 10:30 AM</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-foreground">$1,850</p>
                      <Badge variant="outline" className="mt-1 border-chart-2 text-chart-2">Paid</Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-chart-2/20 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-chart-2" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Michael Chen</p>
                        <p className="text-sm text-muted-foreground">Garden View Residence</p>
                        <p className="text-xs text-muted-foreground mt-1">Nov 1, 2025 • 2:15 PM</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-foreground">$2,400</p>
                      <Badge variant="outline" className="mt-1 border-chart-2 text-chart-2">Paid</Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-accent rounded-lg border border-border">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-chart-4/20 rounded-full flex items-center justify-center">
                        <Clock className="w-5 h-5 text-chart-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">Emma Davis</p>
                        <p className="text-sm text-muted-foreground">Lakeside Apartments - Unit 12B</p>
                        <p className="text-xs text-muted-foreground mt-1">Due: Dec 1, 2025</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-foreground">$1,600</p>
                      <Badge variant="secondary" className="mt-1">Pending</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            
            {/* Quick Stats */}
            <Card className="p-6 border shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-4">Quick Overview</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-chart-2 rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">Occupied</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">9 units</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-chart-4 rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">Vacant</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">3 units</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm font-medium text-foreground">Under Maintenance</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">0 units</span>
                </div>
              </div>
            </Card>

            {/* Maintenance Requests */}
            <Card className="p-6 border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground">Maintenance Queue</h3>
                <Badge variant="destructive">5</Badge>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-accent border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertCircle className="w-4 h-4 text-destructive" />
                        <Badge variant="destructive" className="text-xs">Urgent</Badge>
                      </div>
                      <p className="text-sm font-semibold text-foreground">Water Heater Issue</p>
                      <p className="text-xs text-muted-foreground mt-1">Unit 205 - Sunset Valley</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                    <Button size="sm" variant="outline">Assign</Button>
                  </div>
                </div>

                <div className="p-3 bg-muted rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-4 h-4 text-primary" />
                        <Badge className="text-xs">Normal</Badge>
                      </div>
                      <p className="text-sm font-semibold text-foreground">AC Filter Change</p>
                      <p className="text-xs text-muted-foreground mt-1">Downtown Loft 302</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">5 hours ago</span>
                    <Button size="sm" variant="outline">Assign</Button>
                  </div>
                </div>

                <Button variant="ghost" className="w-full">
                  View All Requests (5)
                </Button>
              </div>
            </Card>

            {/* Active Tenants Summary */}
            <Card className="p-6 border shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-4">Active Tenants</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-semibold">
                      SJ
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Sarah Johnson</p>
                      <p className="text-xs text-muted-foreground">Unit 205</p>
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-chart-2" />
                </div>

                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-chart-1 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                      MC
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Michael Chen</p>
                      <p className="text-xs text-muted-foreground">Garden View</p>
                    </div>
                  </div>
                  <CheckCircle className="w-5 h-5 text-chart-2" />
                </div>

                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-chart-2 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                      ED
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Emma Davis</p>
                      <p className="text-xs text-muted-foreground">Unit 12B</p>
                    </div>
                  </div>
                  <Clock className="w-5 h-5 text-chart-4" />
                </div>

                <Button variant="outline" className="w-full mt-2">
                  View All Tenants (28)
                </Button>
              </div>
            </Card>

            {/* Revenue Breakdown */}
            <Card className="p-6 border shadow-sm">
              <h3 className="text-lg font-bold text-foreground mb-4">Revenue This Month</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Collected</span>
                    <span className="text-sm font-bold text-foreground">$38,200</span>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Pending</span>
                    <span className="text-sm font-bold text-foreground">$4,300</span>
                  </div>
                  <Progress value={10} className="h-2 bg-muted [&>div]:bg-chart-4" />
                </div>
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Total Expected</span>
                    <span className="text-lg font-bold text-foreground">$42,500</span>
                  </div>
                </div>
              </div>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LandlordDashboard;
