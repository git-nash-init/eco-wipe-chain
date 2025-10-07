import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HardDrive, PlayCircle, Clock, CheckCircle2, AlertCircle } from "lucide-react";

const Devices = () => {
  const devices = [
    {
      id: 1,
      name: "Dell XPS 13",
      status: "idle",
      lastWipe: "2025-10-05 14:30",
      assignedUser: "John Smith",
      serialNumber: "DXS13-2024-001",
    },
    {
      id: 2,
      name: "MacBook Pro 16",
      status: "wiping",
      lastWipe: "2025-10-07 09:15",
      assignedUser: "Sarah Johnson",
      serialNumber: "MBP16-2024-042",
      progress: 67,
    },
    {
      id: 3,
      name: "HP EliteBook",
      status: "completed",
      lastWipe: "2025-10-06 16:45",
      assignedUser: "Mike Davis",
      serialNumber: "HPE14-2024-087",
    },
    {
      id: 4,
      name: "Lenovo ThinkPad",
      status: "idle",
      lastWipe: "2025-09-28 11:20",
      assignedUser: "Emily Chen",
      serialNumber: "LTP15-2024-129",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "idle":
        return <Clock className="h-4 w-4" />;
      case "wiping":
        return <AlertCircle className="h-4 w-4" />;
      case "completed":
        return <CheckCircle2 className="h-4 w-4" />;
      default:
        return <HardDrive className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "idle":
        return "secondary";
      case "wiping":
        return "default";
      case "completed":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Devices</h1>
              <p className="text-muted-foreground mt-2">Manage and monitor connected hardware</p>
            </div>
            <Button className="shadow-glow">
              <HardDrive className="mr-2 h-4 w-4" />
              Add Device
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid gap-4">
          {devices.map((device) => (
            <Card key={device.id} className="shadow-card border-border/50 hover:shadow-glow/30 transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-3">
                      <CardTitle className="text-xl">{device.name}</CardTitle>
                      <Badge variant={getStatusColor(device.status)} className="capitalize">
                        <span className="mr-1.5">{getStatusIcon(device.status)}</span>
                        {device.status}
                      </Badge>
                    </div>
                    <CardDescription>Serial: {device.serialNumber}</CardDescription>
                  </div>
                  <Button size="sm" disabled={device.status === "wiping"}>
                    <PlayCircle className="mr-2 h-4 w-4" />
                    {device.status === "wiping" ? "In Progress" : "Start Wipe"}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Last Wipe</p>
                    <p className="font-medium">{device.lastWipe}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Assigned User</p>
                    <p className="font-medium">{device.assignedUser}</p>
                  </div>
                </div>
                {device.status === "wiping" && device.progress && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Wiping progress</span>
                      <span className="text-sm text-muted-foreground">{device.progress}%</span>
                    </div>
                    <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-primary transition-all duration-500"
                        style={{ width: `${device.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Devices;
