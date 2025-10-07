import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Download, Search, FileText, CheckCircle } from "lucide-react";

const Reports = () => {
  const reports = [
    {
      id: "RPT-2024-001",
      device: "Dell XPS 13",
      date: "2025-10-05",
      status: "completed",
      user: "John Smith",
      certificate: true,
    },
    {
      id: "RPT-2024-002",
      device: "MacBook Pro 16",
      date: "2025-10-07",
      status: "in-progress",
      user: "Sarah Johnson",
      certificate: false,
    },
    {
      id: "RPT-2024-003",
      device: "HP EliteBook",
      date: "2025-10-06",
      status: "completed",
      user: "Mike Davis",
      certificate: true,
    },
    {
      id: "RPT-2024-004",
      device: "Lenovo ThinkPad",
      date: "2025-09-28",
      status: "completed",
      user: "Emily Chen",
      certificate: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Reports</h1>
              <p className="text-muted-foreground mt-2">View and download wipe certificates</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 space-y-6">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search reports..." className="pl-10" />
          </div>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>
        </div>

        <div className="grid gap-4">
          {reports.map((report) => (
            <Card key={report.id} className="shadow-card border-border/50">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center shadow-sm">
                      <FileText className="h-6 w-6 text-white" />
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{report.id}</CardTitle>
                      <CardDescription>{report.device}</CardDescription>
                    </div>
                  </div>
                  <Badge variant={report.status === "completed" ? "outline" : "default"} className="capitalize">
                    {report.status === "completed" && <CheckCircle className="mr-1.5 h-3.5 w-3.5" />}
                    {report.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="grid gap-4 md:grid-cols-3 flex-1">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Date</p>
                      <p className="font-medium">{report.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">User</p>
                      <p className="font-medium">{report.user}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Certificate</p>
                      <p className="font-medium">{report.certificate ? "Available" : "Pending"}</p>
                    </div>
                  </div>
                  {report.certificate && (
                    <Button size="sm">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reports;
