import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BiasGauge } from '@/components/BiasGauge';
import { 
  Upload, 
  Mic, 
  Video, 
  Play, 
  Pause, 
  Download, 
  FileAudio,
  AlertTriangle,
  Clock,
  Volume2
} from 'lucide-react';

interface TranscriptionResult {
  id: string;
  fileName: string;
  duration: number;
  transcription: string;
  biasScore: number;
  confidence: number;
  segments: Array<{
    start: number;
    end: number;
    text: string;
    biasScore: number;
    issues: string[];
  }>;
  summary: string;
  keyFindings: string[];
}

const AudioVideoAnalysis: React.FC = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [analysisResult, setAnalysisResult] = useState<TranscriptionResult | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const processingSteps = [
    'Uploading file...',
    'Extracting audio...',
    'Transcribing speech...',
    'Analyzing for bias...',
    'Generating report...'
  ];

  const mockResult: TranscriptionResult = {
    id: '1',
    fileName: 'political_speech.mp4',
    duration: 180,
    transcription: 'My fellow Americans, we face unprecedented challenges that threaten our very democracy. The radical policies of our opponents will devastate our economy and destroy everything we hold dear. We must take immediate action to save our nation from this catastrophic decline. Our revolutionary approach will transform America and make us great again. The fake news media refuses to report the truth about our incredible achievements.',
    biasScore: 82,
    confidence: 94,
    segments: [
      {
        start: 0,
        end: 15,
        text: 'My fellow Americans, we face unprecedented challenges',
        biasScore: 45,
        issues: ['Appeal to patriotism']
      },
      {
        start: 15,
        end: 35,
        text: 'that threaten our very democracy. The radical policies',
        biasScore: 78,
        issues: ['Fear appeal', 'Loaded language']
      },
      {
        start: 35,
        end: 55,
        text: 'of our opponents will devastate our economy',
        biasScore: 85,
        issues: ['Catastrophizing', 'Emotional language']
      },
      {
        start: 55,
        end: 75,
        text: 'and destroy everything we hold dear',
        biasScore: 90,
        issues: ['Fear mongering', 'Absolute statements']
      },
      {
        start: 75,
        end: 95,
        text: 'We must take immediate action to save our nation',
        biasScore: 72,
        issues: ['Urgency manipulation', 'Hero complex']
      }
    ],
    summary: 'This speech contains extensive use of emotional manipulation, fear appeals, and polarizing language designed to create urgency and division.',
    keyFindings: [
      'High frequency of fear-based language (73% of segments)',
      'Extensive use of absolute statements without evidence',
      'Strong us-vs-them framing throughout',
      'Emotional appeals override factual content',
      'Dismissive language toward media criticism'
    ]
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type.startsWith('audio/') || file.type.startsWith('video/'))) {
      setUploadedFile(file);
    }
  };

  const handleProcess = async () => {
    if (!uploadedFile) return;
    
    setIsProcessing(true);
    
    for (let i = 0; i < processingSteps.length; i++) {
      setProcessingStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    
    setAnalysisResult(mockResult);
    setIsProcessing(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getBiasColor = (score: number) => {
    if (score <= 30) return 'text-success';
    if (score <= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getFileIcon = (file: File | null) => {
    if (!file) return <Upload className="w-12 h-12" />;
    if (file.type.startsWith('audio/')) return <FileAudio className="w-12 h-12" />;
    return <Video className="w-12 h-12" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Audio/Video Analysis</h1>
        <p className="text-muted-foreground">AI-powered transcription and bias detection for speech content</p>
      </div>

      {/* Upload Section */}
      {!analysisResult && (
        <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="w-5 h-5 text-accent" />
              Upload Audio/Video File
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="border-2 border-dashed border-border/50 rounded-lg p-12 text-center hover:border-primary/50 transition-colors">
              <div className="text-muted-foreground mb-4">
                {getFileIcon(uploadedFile)}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Upload Media File</h3>
              <p className="text-muted-foreground mb-4">
                Support for MP3, WAV, MP4, MOV files. Maximum duration: 2 hours
              </p>
              <input
                type="file"
                accept="audio/*,video/*"
                onChange={handleFileUpload}
                className="hidden"
                id="media-upload"
              />
              <label htmlFor="media-upload">
                <Button className="bg-gradient-primary hover:opacity-90" asChild>
                  <span>Choose File</span>
                </Button>
              </label>
            </div>

            {uploadedFile && (
              <div className="flex items-center justify-between p-4 bg-background/30 rounded-lg border border-border/30">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/20">
                    {uploadedFile.type.startsWith('audio/') ? 
                      <FileAudio className="w-6 h-6 text-primary" /> : 
                      <Video className="w-6 h-6 text-primary" />
                    }
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{uploadedFile.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB • {uploadedFile.type.split('/')[0]}
                    </p>
                  </div>
                </div>
                <Button 
                  onClick={handleProcess}
                  disabled={isProcessing}
                  className="bg-gradient-secondary hover:opacity-90"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin mr-2" />
                      Processing...
                    </>
                  ) : (
                    'Start Analysis'
                  )}
                </Button>
              </div>
            )}

            {isProcessing && (
              <div className="space-y-4">
                <Progress value={(processingStep + 1) / processingSteps.length * 100} className="w-full" />
                <div className="space-y-2">
                  {processingSteps.map((step, index) => (
                    <div key={index} className={`flex items-center gap-2 text-sm ${
                      index === processingStep ? 'text-foreground font-medium' : 
                      index < processingStep ? 'text-success' : 'text-muted-foreground'
                    }`}>
                      <div className={`w-2 h-2 rounded-full ${
                        index === processingStep ? 'bg-primary animate-pulse' :
                        index < processingStep ? 'bg-success' : 'bg-muted'
                      }`} />
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Analysis Results */}
      {analysisResult && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Duration</p>
                    <p className="text-2xl font-bold text-foreground">{formatTime(analysisResult.duration)}</p>
                  </div>
                  <Clock className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Confidence</p>
                    <p className="text-2xl font-bold text-foreground">{analysisResult.confidence}%</p>
                  </div>
                  <Volume2 className="w-8 h-8 text-success" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Segments</p>
                    <p className="text-2xl font-bold text-foreground">{analysisResult.segments.length}</p>
                  </div>
                  <Mic className="w-8 h-8 text-accent" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
              <CardContent className="p-6 flex items-center justify-center">
                <BiasGauge score={analysisResult.biasScore} size="sm" />
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analysis */}
          <Tabs defaultValue="transcript" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="transcript">Transcript</TabsTrigger>
              <TabsTrigger value="segments">Segments</TabsTrigger>
              <TabsTrigger value="analysis">Analysis</TabsTrigger>
              <TabsTrigger value="report">Report</TabsTrigger>
            </TabsList>

            <TabsContent value="transcript" className="space-y-6 mt-6">
              <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Full Transcript</span>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-1" />
                        Export
                      </Button>
                      <Badge className="bg-primary/20 text-primary border-primary/30">
                        {analysisResult.confidence}% Accuracy
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-6 bg-background/30 rounded-lg border border-border/30">
                    <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                      {analysisResult.transcription}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 bg-background/20 rounded-lg">
                    <Button variant="outline" size="sm">
                      <Play className="w-4 h-4 mr-1" />
                      Play Audio
                    </Button>
                    <div className="flex-1">
                      <Progress value={33} className="w-full" />
                    </div>
                    <span className="text-sm text-muted-foreground">1:23 / {formatTime(analysisResult.duration)}</span>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="segments" className="space-y-4 mt-6">
              <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                <CardHeader>
                  <CardTitle>Bias Analysis by Segment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {analysisResult.segments.map((segment, index) => (
                    <div key={index} className="p-4 rounded-lg border border-border/30 bg-background/20 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">
                          {formatTime(segment.start)} - {formatTime(segment.end)}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${getBiasColor(segment.biasScore)}`}>
                            {segment.biasScore}% bias
                          </span>
                          <Button variant="ghost" size="sm" className="h-6 px-2">
                            <Play className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      
                      <p className="text-foreground">{segment.text}</p>
                      
                      {segment.issues.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {segment.issues.map((issue, issueIndex) => (
                            <Badge key={issueIndex} className="text-xs bg-warning/20 text-warning border-warning/30">
                              {issue}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analysis" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                  <CardHeader>
                    <CardTitle>Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground leading-relaxed">
                      {analysisResult.summary}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                  <CardHeader>
                    <CardTitle>Key Findings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {analysisResult.keyFindings.map((finding, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-background/30">
                        <AlertTriangle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-foreground">{finding}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="report" className="space-y-6 mt-6">
              <Card className="bg-gradient-card border-border/50 backdrop-blur-sm shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Analysis Report</span>
                    <Button className="bg-gradient-primary hover:opacity-90">
                      <Download className="w-4 h-4 mr-2" />
                      Export Report
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="prose prose-sm max-w-none text-foreground">
                    <h3 className="text-lg font-semibold text-foreground">Audio Analysis Report</h3>
                    <div className="grid grid-cols-2 gap-4 p-4 bg-background/30 rounded-lg text-sm">
                      <div><strong>File:</strong> {analysisResult.fileName}</div>
                      <div><strong>Duration:</strong> {formatTime(analysisResult.duration)}</div>
                      <div><strong>Confidence:</strong> {analysisResult.confidence}%</div>
                      <div><strong>Bias Score:</strong> {analysisResult.biasScore}/100</div>
                    </div>

                    <h4 className="text-base font-medium text-foreground mt-6">Executive Summary</h4>
                    <p className="text-muted-foreground">
                      The analyzed audio content demonstrates significant bias through emotional manipulation, 
                      fear appeals, and polarizing language. The speaker employs multiple propaganda techniques 
                      to influence audience perception and create urgency around their message.
                    </p>

                    <h4 className="text-base font-medium text-foreground mt-6">Bias Techniques Detected</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Fear-based messaging (73% of segments)</li>
                      <li>• Emotional appeals over factual content</li>
                      <li>• Us-vs-them framing throughout</li>
                      <li>• Absolute statements without evidence</li>
                      <li>• Urgency manipulation tactics</li>
                    </ul>

                    <h4 className="text-base font-medium text-foreground mt-6">Recommendations</h4>
                    <ul className="space-y-1 text-muted-foreground">
                      <li>• Verify claims made during emotional appeals</li>
                      <li>• Seek additional sources for context</li>
                      <li>• Be aware of manipulation techniques used</li>
                      <li>• Focus on factual content over emotional language</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
};

export default AudioVideoAnalysis;