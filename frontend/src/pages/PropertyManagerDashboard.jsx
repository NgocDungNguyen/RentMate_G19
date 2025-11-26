import React from 'react';
import { LayoutGrid, ClipboardList, Settings, BarChart3, Wrench, Users, Building, AlertTriangle, CheckCircle2, Clock, XCircle, TrendingUp, Calendar, Filter, Search, MoreVertical, MapPin, Zap } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';

const PropertyManagerDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation Bar */}
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <LayoutGrid className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Property Manager</h1>
                <p className="text-xs text-muted-foreground">Multi-Property Operations Center</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg">
                <Building className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">24 Properties</span>
              </div>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                PM
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Dashboard Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Top Metrics Row - 5 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          <Card className="p-5 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Building className="w-5 h-5 text-primary" />
              </div>
              <TrendingUp className="w-4 h-4 text-chart-2" />
            </div>
            <p className="text-xs text-muted-foreground mb-1">Total Units</p>
            <h3 className="text-2xl font-bold text-foreground">156</h3>
            <p className="text-xs text-muted-foreground mt-1">Across 24 properties</p>
          </Card>

          <Card className="p-5 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-chart-2" />
              </div>
              <span className="text-xs font-medium text-chart-2">94%</span>
            </div>
            <p className="text-xs text-muted-foreground mb-1">Occupied</p>
            <h3 className="text-2xl font-bold text-foreground">147</h3>
            <Progress value={94} className="h-1 mt-2" />
          </Card>

          <Card className="p-5 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
              <Badge variant="destructive" className="text-xs">Urgent</Badge>
            </div>
            <p className="text-xs text-muted-foreground mb-1">Open Issues</p>
            <h3 className="text-2xl font-bold text-foreground">23</h3>
            <p className="text-xs text-destructive mt-1">7 critical • 16 normal</p>
          </Card>

          <Card className="p-5 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-chart-4/10 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-chart-4" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">Today</span>
            </div>
            <p className="text-xs text-muted-foreground mb-1">Pending Tasks</p>
            <h3 className="text-2xl font-bold text-foreground">18</h3>
            <p className="text-xs text-muted-foreground mt-1">12 inspections • 6 calls</p>
          </Card>

          <Card className="p-5 border shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 bg-chart-1/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-chart-1" />
              </div>
              <TrendingUp className="w-4 h-4 text-chart-2" />
            </div>
            <p className="text-xs text-muted-foreground mb-1">Active Tenants</p>
            <h3 className="text-2xl font-bold text-foreground">147</h3>
            <p className="text-xs text-chart-2 mt-1">+5 this month</p>
          </Card>
        </div>

        {/* Main Grid - 3 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column - Maintenance Tracker (Wider) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Maintenance Priority Board */}
            <Card className="border shadow-sm">
              <div className="p-5 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                      <Wrench className="w-5 h-5 text-primary" />
                      Maintenance Board
                    </h3>
                    <p className="text-sm text-muted-foreground">Priority workflow management</p>
                  </div>
                  <Button size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>

              <div className="p-5">
                {/* Critical Section */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-destructive" />
                      <h4 className="text-sm font-bold text-foreground">Critical (7)</h4>
                    </div>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">View All</Button>
                  </div>
                  <div className="space-y-2">
                    <div className="p-3 bg-destructive/5 border border-destructive/20 rounded-lg hover:bg-destructive/10 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="destructive" className="text-xs">SLA: 2h</Badge>
                            <span className="text-xs text-muted-foreground">#MNT-1847</span>
                          </div>
                          <p className="text-sm font-semibold text-foreground">Heating System Failure</p>
                          <p className="text-xs text-muted-foreground mt-1">Building C - Unit 302 • Reported 30 min ago</p>
                        </div>
                        <Zap className="w-4 h-4 text-destructive flex-shrink-0 ml-2" />
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <Button size="sm" variant="destructive" className="h-7 text-xs">Assign Tech</Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs">Details</Button>
                      </div>
                    </div>

                    <div className="p-3 bg-destructive/5 border border-destructive/20 rounded-lg hover:bg-destructive/10 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="destructive" className="text-xs">SLA: 4h</Badge>
                            <span className="text-xs text-muted-foreground">#MNT-1845</span>
                          </div>
                          <p className="text-sm font-semibold text-foreground">Major Water Leak</p>
                          <p className="text-xs text-muted-foreground mt-1">Oak Street Plaza - Unit 105 • Reported 1h ago</p>
                        </div>
                        <Zap className="w-4 h-4 text-destructive flex-shrink-0 ml-2" />
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <Button size="sm" variant="destructive" className="h-7 text-xs">Assign Tech</Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs">Details</Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* In Progress Section */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-primary animate-spin-slow" />
                      <h4 className="text-sm font-bold text-foreground">In Progress (11)</h4>
                    </div>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">View All</Button>
                  </div>
                  <div className="space-y-2">
                    <div className="p-3 bg-accent border rounded-lg hover:bg-accent/80 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className="text-xs">Tech: John M.</Badge>
                            <span className="text-xs text-muted-foreground">#MNT-1842</span>
                          </div>
                          <p className="text-sm font-semibold text-foreground">AC Unit Maintenance</p>
                          <p className="text-xs text-muted-foreground mt-1">Garden View Apts • Started 2h ago</p>
                        </div>
                      </div>
                      <Progress value={65} className="h-1.5 mb-2" />
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Est. completion: 1.5h</span>
                        <Button size="sm" variant="ghost" className="h-6 text-xs">Track</Button>
                      </div>
                    </div>

                    <div className="p-3 bg-accent border rounded-lg hover:bg-accent/80 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge className="text-xs">Tech: Sarah K.</Badge>
                            <span className="text-xs text-muted-foreground">#MNT-1840</span>
                          </div>
                          <p className="text-sm font-semibold text-foreground">Electrical Panel Repair</p>
                          <p className="text-xs text-muted-foreground mt-1">Riverside Tower • Started 4h ago</p>
                        </div>
                      </div>
                      <Progress value={85} className="h-1.5 mb-2" />
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">Est. completion: 30m</span>
                        <Button size="sm" variant="ghost" className="h-6 text-xs">Track</Button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scheduled Section */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-chart-4" />
                      <h4 className="text-sm font-bold text-foreground">Scheduled (5)</h4>
                    </div>
                    <Button variant="ghost" size="sm" className="h-7 text-xs">View All</Button>
                  </div>
                  <div className="space-y-2">
                    <div className="p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors cursor-pointer">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="secondary" className="text-xs">Tomorrow 9:00 AM</Badge>
                          </div>
                          <p className="text-sm font-semibold text-foreground">Monthly Fire System Test</p>
                          <p className="text-xs text-muted-foreground mt-1">All Buildings • Routine</p>
                        </div>
                        <Button size="sm" variant="outline" className="h-7 text-xs ml-2">Reschedule</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

          </div>

          {/* Middle Column - Property Overview */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Properties at a Glance */}
            <Card className="border shadow-sm">
              <div className="p-5 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">Properties Overview</h3>
                    <p className="text-sm text-muted-foreground">Portfolio snapshot</p>
                  </div>
                  <Button variant="outline" size="sm">
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="p-5">
                <div className="space-y-3">
                  <div className="p-4 bg-muted rounded-lg hover:bg-accent transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                          <Building className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">Sunset Valley Complex</h4>
                          <p className="text-xs text-muted-foreground">24 units • San Francisco</p>
                        </div>
                      </div>
                      <Badge className="bg-chart-2/20 text-chart-2 border-0">98%</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">23</p>
                        <p className="text-xs text-muted-foreground">Occupied</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">3</p>
                        <p className="text-xs text-muted-foreground">Issues</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">1</p>
                        <p className="text-xs text-muted-foreground">Vacant</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" className="flex-1 h-8 text-xs">View Details</Button>
                      <Button size="sm" variant="ghost" className="h-8 px-2">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 bg-muted rounded-lg hover:bg-accent transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-chart-1/20 rounded-lg flex items-center justify-center">
                          <Building className="w-6 h-6 text-chart-1" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">Downtown Residences</h4>
                          <p className="text-xs text-muted-foreground">18 units • San Francisco</p>
                        </div>
                      </div>
                      <Badge className="bg-chart-2/20 text-chart-2 border-0">94%</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">17</p>
                        <p className="text-xs text-muted-foreground">Occupied</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">5</p>
                        <p className="text-xs text-muted-foreground">Issues</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">1</p>
                        <p className="text-xs text-muted-foreground">Vacant</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" className="flex-1 h-8 text-xs">View Details</Button>
                      <Button size="sm" variant="ghost" className="h-8 px-2">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="p-4 bg-muted rounded-lg hover:bg-accent transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-chart-3/20 rounded-lg flex items-center justify-center">
                          <Building className="w-6 h-6 text-chart-3" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">Lakeside Apartments</h4>
                          <p className="text-xs text-muted-foreground">32 units • Oakland</p>
                        </div>
                      </div>
                      <Badge className="bg-chart-4/20 text-chart-4 border-0">91%</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-3">
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">29</p>
                        <p className="text-xs text-muted-foreground">Occupied</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">8</p>
                        <p className="text-xs text-muted-foreground">Issues</p>
                      </div>
                      <div className="text-center p-2 bg-background rounded">
                        <p className="text-lg font-bold text-foreground">3</p>
                        <p className="text-xs text-muted-foreground">Vacant</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="outline" className="flex-1 h-8 text-xs">View Details</Button>
                      <Button size="sm" variant="ghost" className="h-8 px-2">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <Button variant="ghost" className="w-full">
                    View All Properties (24)
                  </Button>
                </div>
              </div>
            </Card>

          </div>

          {/* Right Column - Analytics & Tasks */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Today's Schedule */}
            <Card className="border shadow-sm">
              <div className="p-5 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-primary" />
                      Today's Tasks
                    </h3>
                  </div>
                  <Badge variant="secondary">18</Badge>
                </div>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <input type="checkbox" className="w-4 h-4 rounded border-border" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">Unit 205 Inspection</p>
                      <p className="text-xs text-muted-foreground">10:00 AM • Sunset Valley</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <input type="checkbox" className="w-4 h-4 rounded border-border" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">Lease Renewal Call</p>
                      <p className="text-xs text-muted-foreground">2:00 PM • Unit 12B</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <input type="checkbox" className="w-4 h-4 rounded border-border" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">Property Walkthrough</p>
                      <p className="text-xs text-muted-foreground">4:30 PM • Downtown</p>
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full text-xs">View All Tasks</Button>
                </div>
              </div>
            </Card>

            {/* Performance Metrics */}
            <Card className="border shadow-sm">
              <div className="p-5 border-b border-border">
                <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-primary" />
                  Performance
                </h3>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Avg Response Time</span>
                    <span className="text-sm font-bold text-foreground">2.4h</span>
                  </div>
                  <Progress value={82} className="h-2" />
                  <p className="text-xs text-chart-2 mt-1">↓ 18% vs last month</p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Resolution Rate</span>
                    <span className="text-sm font-bold text-foreground">94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                  <p className="text-xs text-chart-2 mt-1">↑ 5% vs last month</p>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Tenant Satisfaction</span>
                    <span className="text-sm font-bold text-foreground">4.7/5</span>
                  </div>
                  <Progress value={94} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">Based on 127 reviews</p>
                </div>
              </div>
            </Card>

            {/* Urgent Alerts */}
            <Card className="border shadow-sm border-destructive/20">
              <div className="p-5 border-b border-border bg-destructive/5">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                    Urgent Alerts
                  </h3>
                  <Badge variant="destructive">7</Badge>
                </div>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  <div className="p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground">Heating Failure</p>
                        <p className="text-xs text-muted-foreground">Building C-302 • 30m ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Zap className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground">Water Leak</p>
                        <p className="text-xs text-muted-foreground">Oak St Plaza-105 • 1h ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-destructive/5 border border-destructive/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground">Elevator Issue</p>
                        <p className="text-xs text-muted-foreground">Riverside Tower • 2h ago</p>
                      </div>
                    </div>
                  </div>
                  <Button variant="destructive" size="sm" className="w-full text-xs">
                    View All Alerts
                  </Button>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="border shadow-sm">
              <div className="p-5 border-b border-border">
                <h3 className="text-base font-bold text-foreground">This Month</h3>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-chart-2" />
                    <span className="text-sm text-foreground">Completed</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">142</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-chart-4" />
                    <span className="text-sm text-foreground">Pending</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">23</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    <XCircle className="w-4 h-4 text-destructive" />
                    <span className="text-sm text-foreground">Overdue</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">3</span>
                </div>
              </div>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyManagerDashboard;
