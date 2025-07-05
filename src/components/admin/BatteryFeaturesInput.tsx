import React from "react";
import Icon from "../Icon";

interface BatteryFeaturesInputProps {
  features: string[];
  onFeatureChange: (index: number, value: string) => void;
  onAddFeature: () => void;
  onRemoveFeature: (index: number) => void;
}

const BatteryFeaturesInput: React.FC<BatteryFeaturesInputProps> = ({
  features,
  onFeatureChange,
  onAddFeature,
  onRemoveFeature,
}) => {
  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow-inner mb-4">
      <h4 className="text-md sm:text-lg font-semibold text-gray-800 mb-3">
        Battery Features
      </h4>

      {/* Scrollable Feature List */}
      <div className="space-y-2 overflow-y-auto pr-1 mb-2 pb-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        {features.map((feature, index) => (
          <div key={index} className="flex gap-2 flex-shrink-0">
            <input
              type="text"
              id={`feature-${index}`}
              value={feature}
              onChange={(e) => onFeatureChange(index, e.target.value)}
              className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              placeholder="Enter a feature..."
            />
            {features.length > 1 && (
              <button
                type="button"
                onClick={() => onRemoveFeature(index)}
                className="px-2 sm:px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg flex-shrink-0 transition-colors"
              >
                <Icon name="trash" className="h-3 w-3 sm:h-4 sm:w-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add Feature Button */}
      <button
        type="button"
        onClick={onAddFeature}
        className="mt-2 text-blue-600 hover:text-blue-700 text-xs sm:text-sm flex items-center hover:bg-blue-50 px-2 py-1 rounded transition-colors"
      >
        <Icon name="plus" className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
        Add Feature
      </button>
    </div>
  );
};

export default React.memo(BatteryFeaturesInput);