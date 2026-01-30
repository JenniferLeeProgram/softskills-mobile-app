import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { User, Mail, Briefcase, Award, Settings } from "lucide-react";

interface ProfileScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  profileData: {
    name: string;
    email: string;
    role: string;
    department: string;
    joinDate: string;
    totalCoins: number;
    level: number;
    achievements: Array<{
      id: string;
      title: string;
      description: string;
      earnedDate: string;
    }>;
  };
}

export function ProfileScreen({ onNavigate, profileData }: ProfileScreenProps) {
  return (
    <div className="pb-20 md:pb-8">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 px-4 py-8 md:px-6 md:py-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-2">Profile</h2>
          <p className="text-muted-foreground">Manage your account and view achievements</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 md:px-6 md:py-8 space-y-6">
        {/* Profile Info */}
        <Card className="p-6">
          <div className="flex items-start gap-6 mb-6">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-blue-100 text-blue-700 text-xl">
                {profileData.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="mb-1">{profileData.name}</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>{profileData.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span>
                    {profileData.role} · {profileData.department}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Member since {profileData.joinDate}</span>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <div className="text-center flex-1">
              <div className="text-2xl font-medium mb-1">{profileData.totalCoins}</div>
              <p className="text-sm text-muted-foreground">Total Coins</p>
            </div>
            <div className="text-center flex-1 border-l pl-4">
              <div className="text-2xl font-medium mb-1">Level {profileData.level}</div>
              <p className="text-sm text-muted-foreground">Current Level</p>
            </div>
            <div className="text-center flex-1 border-l pl-4">
              <div className="text-2xl font-medium mb-1">
                {profileData.achievements.length}
              </div>
              <p className="text-sm text-muted-foreground">Achievements</p>
            </div>
          </div>
        </Card>

        {/* Achievements */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3>Achievements</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate("certificate")}
            >
              View Certificate
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {profileData.achievements.map((achievement) => (
              <Card key={achievement.id} className="p-5">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-amber-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="mb-1">{achievement.title}</h4>
                    <p className="text-sm text-muted-foreground mb-2 leading-relaxed">
                      {achievement.description}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      Earned {achievement.earnedDate}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
