import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, FileCheck, HardDrive, Leaf, PlayCircle, Download } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Wipes",
      value: "1,247",
      change: "+12% from last month",
      icon: HardDrive,
      gradient: "from-primary to-primary-glow",
    },
    {
      title: "Carbon Offset",
      value: "2.4 tons",
      change: "CO₂ equivalent saved",
      icon: Leaf,
      gradient: "from-secondary to-accent",
    },
    {
      title: "Certificates Issued",
      value: "1,098",
      change: "Available for download",
      icon: FileCheck,
      gradient: "from-primary to-secondary",
    },
  ];

  const recentActivity = [
    { device: "Dell XPS 13", status: "Completed", time: "2 minutes ago", progress: 100 },
    { device: "MacBook Pro 16", status: "In Progress", time: "5 minutes ago", progress: 67 },
    { device: "HP EliteBook", status: "Completed", time: "1 hour ago", progress: 100 },
    { device: "Lenovo ThinkPad", status: "Queued", time: "Just now", progress: 0 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground mt-2">Welcome back! Here's your eco-impact overview.</p>
            </div>
            <Button className="shadow-glow">
              <PlayCircle className="mr-2 h-4 w-4" />
              Start New Wipe
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-8">
        <div className="grid gap-6 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.title} className="shadow-card border-border/50 overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardDescription className="text-xs uppercase tracking-wide font-medium">{stat.title}</CardDescription>
                    <div className={`h-10 w-10 rounded-lg bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-sm`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mt-2">{stat.change}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="shadow-card border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription className="mt-1">Live wipe status updates</CardDescription>
                </div>
                <Activity className="h-5 w-5 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{activity.device}</p>
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-primary transition-all duration-500"
                            style={{ width: `${activity.progress}%` }}
                          />
                        </div>
                        <span
                          className={`text-xs font-medium ${
                            activity.status === "Completed"
                              ? "text-secondary"
                              : activity.status === "In Progress"
                              ? "text-primary"
                              : "text-muted-foreground"
                          }`}
                        >
                          {activity.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card border-border/50">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription className="mt-1">Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Button variant="outline" className="justify-start h-auto py-4">
                <PlayCircle className="mr-3 h-5 w-5 text-primary" />
                <div className="text-left">
                  <div className="font-medium">Start New Wipe</div>
                  <div className="text-xs text-muted-foreground">Begin secure data erasure</div>
                </div>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-4">
                <HardDrive className="mr-3 h-5 w-5 text-primary" />
                <div className="text-left">
                  <div className="font-medium">View Devices</div>
                  <div className="text-xs text-muted-foreground">Manage connected hardware</div>
                </div>
              </Button>
              <Button variant="outline" className="justify-start h-auto py-4">
                <Download className="mr-3 h-5 w-5 text-primary" />
                <div className="text-left">
                  <div className="font-medium">Download Reports</div>
                  <div className="text-xs text-muted-foreground">Export certificates & logs</div>
                </div>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
