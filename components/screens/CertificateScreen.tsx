import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Award, Download, Share2, CheckCircle2 } from "lucide-react";

interface CertificateScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  certificateData: {
    userName: string;
    completionDate: string;
    skillsMastered: Array<{
      name: string;
      progress: number;
    }>;
    totalLessons: number;
    totalCoins: number;
    certificateId: string;
  };
}

export function CertificateScreen({ onNavigate, certificateData }: CertificateScreenProps) {
  const handleDownload = () => {
    // In a real app, this would generate and download PDF
    console.log("Downloading certificate...");
  };

  const handleShare = () => {
    // In a real app, this would open share dialog
    console.log("Sharing to LinkedIn...");
  };

  return (
    <div className="pb-20 md:pb-8 min-h-screen bg-gradient-to-br from-amber-50 to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-6 md:px-6 md:py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-amber-100 rounded-full flex items-center justify-center mb-4">
            <Award className="w-10 h-10 text-amber-600" />
          </div>
          <h2 className="mb-2">Achievement Unlocked!</h2>
          <p className="text-muted-foreground">
            You've completed your professional development journey
          </p>
        </div>

        {/* Certificate Preview */}
        <Card className="p-8 md:p-12 bg-white shadow-xl border-2 mb-6">
          <div className="border-4 border-double border-primary/20 p-8 md:p-10">
            <div className="text-center mb-6">
              <h1 className="mb-4 text-primary">Certificate of Completion</h1>
              <p className="text-muted-foreground text-sm mb-6">
                This certifies that
              </p>
              <h2 className="mb-6">{certificateData.userName}</h2>
              <p className="text-muted-foreground mb-6">
                has successfully completed the <strong>SoftSkills</strong> professional
                development program, demonstrating proficiency in essential workplace
                competencies.
              </p>
            </div>

            {/* Skills Mastered */}
            <div className="mb-6">
              <h4 className="text-center mb-4">Skills Mastered</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {certificateData.skillsMastered.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col items-center p-3 bg-blue-50 rounded-lg"
                  >
                    <CheckCircle2 className="w-6 h-6 text-green-600 mb-2" />
                    <span className="text-sm font-medium text-center">
                      {skill.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {skill.progress}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <Badge variant="secondary" className="px-4 py-2">
                {certificateData.totalLessons} Lessons Completed
              </Badge>
              <Badge variant="secondary" className="px-4 py-2">
                {certificateData.totalCoins} Coins Earned
              </Badge>
            </div>

            {/* Footer */}
            <div className="text-center border-t pt-6">
              <p className="text-sm text-muted-foreground mb-1">
                Completion Date: {certificateData.completionDate}
              </p>
              <p className="text-xs text-muted-foreground">
                Certificate ID: {certificateData.certificateId}
              </p>
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <Button size="lg" onClick={handleDownload}>
            <Download className="w-5 h-5 mr-2" />
            Download PDF
          </Button>
          <Button size="lg" variant="outline" onClick={handleShare}>
            <Share2 className="w-5 h-5 mr-2" />
            Share to LinkedIn
          </Button>
        </div>

        {/* Next Steps */}
        <Card className="p-6 bg-purple-50 border-purple-200">
          <h4 className="mb-3 text-purple-900">What's Next?</h4>
          <p className="text-sm text-purple-700 mb-4 leading-relaxed">
            Continue developing your skills with advanced lessons, mentor others in the
            community, or explore specialized learning paths tailored to your career
            goals.
          </p>
          <Button
            variant="outline"
            className="w-full md:w-auto border-purple-300 text-purple-700 hover:bg-purple-100"
            onClick={() => onNavigate("home")}
          >
            Back to Home
          </Button>
        </Card>
      </div>
    </div>
  );
}
