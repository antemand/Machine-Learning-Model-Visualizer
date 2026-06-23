import { useState, useEffect } from 'react';
import { getExplanation } from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';

interface EducationPanelProps {
  modelId: string;
  className?: string;
}

export default function EducationPanel({ modelId, className = '' }: EducationPanelProps) {
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!modelId) return;

    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getExplanation(modelId);
        setContent(data);
      } catch (err) {
        setError('Failed to load educational content');
        console.error('Education content error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, [modelId]);

  if (loading) {
    return (
      <div className={`card ${className}`}>
        <div className="p-4">
          <LoadingSpinner />
          <p className="text-center mt-2 text-gray-500">Loading educational content...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`card ${className}`}>
        <div className="p-4 text-red-500">{error}</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className={`card ${className}`}>
        <div className="p-4 text-gray-500">Select a model to view educational content</div>
      </div>
    );
  }

  return (
    <div className={`card ${className}`}>
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-3">{content.title}</h3>
        <div className="prose max-w-none">
          {content.sections?.map((section: any, index: number) => (
            <div key={index} className="mb-4">
              <h4 className="font-medium text-blue-600 mb-1">{section.title}</h4>
              <p className="text-sm">{section.content}</p>
              {section.math && (
                <div className="mt-2 p-2 bg-gray-50 rounded">
                  <code className="text-xs">{section.math}</code>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}