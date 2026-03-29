import { ExternalLink, Award, Calendar, Trophy, Upload, X } from "lucide-react";
import { useState } from "react";
import { certificates } from "@/lib/certificates";

const CertificatesSection = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string>("");

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'technical':
        return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
      case 'professional':
        return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'academic':
        return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
      default:
        return 'bg-gray-500/10 text-gray-600 border-gray-500/20';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    });
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setUploadStatus("File size must be less than 5MB");
        return;
      }
      if (!file.type.startsWith('image/')) {
        setUploadStatus("Please select an image file");
        return;
      }

      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setUploadStatus("");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploadStatus("Uploading...");

    // Simulate upload process
    try {
      // In a real app, you would upload to a server here
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate delay

      setUploadStatus("Certificate uploaded successfully!");
      setTimeout(() => {
        setShowUploadModal(false);
        setSelectedFile(null);
        setPreviewUrl(null);
        setUploadStatus("");
      }, 2000);
    } catch (error) {
      setUploadStatus("Upload failed. Please try again.");
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setUploadStatus("");
  };

  return (
    <section id="certificates" className="relative py-24 overflow-hidden glass-section">
      <div className="floating-gradient w-96 h-96 bg-secondary/10 bottom-0 -left-48" />
      <div className="container mx-auto px-6">
        <div className="text-center mb-4">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            <Trophy className="inline-block mr-3 mb-1" size={36} />
            Certifications
          </h2>
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors mx-auto"
          >
           
          </button>
        </div>
        <p className="text-muted-foreground text-center max-w-xl mx-auto mb-14">
          Professional certifications and credentials that validate my expertise and commitment to continuous learning.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {certificates.map((cert) => (
            <div key={cert.id} className="glass-card-hover p-6 flex flex-col group">
              {/* Certificate Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="text-primary" size={20} />
                    <span className={`px-2 py-1 text-xs rounded-full border ${getCategoryColor(cert.category)}`}>
                      {cert.category.charAt(0).toUpperCase() + cert.category.slice(1)}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-primary font-medium text-sm">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="flex-1 mb-4">
                {cert.description && (
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                    {cert.description}
                  </p>
                )}

                {/* Date Information */}
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar size={12} />
                    Issued: {formatDate(cert.issueDate)}
                  </div>
                  {cert.expiryDate && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar size={12} />
                      Expires: {formatDate(cert.expiryDate)}
                    </div>
                  )}
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="px-2 py-0.5 text-xs rounded bg-primary/10 text-primary border border-primary/15">
                      {skill}
                    </span>
                  ))}
                  {cert.skills.length > 3 && (
                    <span className="px-2 py-0.5 text-xs rounded bg-secondary/10 text-secondary-foreground border border-secondary/15">
                      +{cert.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={14} /> Verify
                  </a>
                )}
                {cert.credentialId && (
                  <span className="text-xs text-muted-foreground">
                    ID: {cert.credentialId}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              {certificates.length}
            </div>
            <div className="text-sm text-muted-foreground">
              Total Certifications
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              {certificates.filter(c => c.category === 'technical').length}
            </div>
            <div className="text-sm text-muted-foreground">
              Technical
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              {certificates.filter(c => c.category === 'professional').length}
            </div>
            <div className="text-sm text-muted-foreground">
              Professional
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              {certificates.filter(c => c.expiryDate).length}
            </div>
            <div className="text-sm text-muted-foreground">
              Active
            </div>
          </div>
        </div>

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="glass-section max-w-md w-full p-6 rounded-xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Upload Certificate</h3>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                    id="certificate-upload"
                  />
                  <label htmlFor="certificate-upload" className="cursor-pointer">
                    <Upload className="mx-auto mb-4 text-gray-400" size={48} />
                    <p className="text-gray-300 mb-2">Click to upload certificate image</p>
                    <p className="text-sm text-gray-500">PNG, JPG, JPEG up to 5MB</p>
                  </label>
                </div>

                {previewUrl && (
                  <div className="relative">
                    <img
                      src={previewUrl}
                      alt="Certificate preview"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <button
                      onClick={clearSelection}
                      className="absolute top-2 right-2 bg-red-500/80 hover:bg-red-600 text-white rounded-full p-1 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                )}

                {uploadStatus && (
                  <p className={`text-sm text-center ${
                    uploadStatus.includes('successfully')
                      ? 'text-green-400'
                      : uploadStatus.includes('failed')
                      ? 'text-red-400'
                      : 'text-blue-400'
                  }`}>
                    {uploadStatus}
                  </p>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="flex-1 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleUpload}
                    disabled={!selectedFile || uploadStatus === "Uploading..."}
                    className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                  >
                    {uploadStatus === "Uploading..." ? "Uploading..." : "Upload"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CertificatesSection;