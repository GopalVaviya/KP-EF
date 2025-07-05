import React, { useState, useEffect, useRef } from "react";
import Icon from "../Icon";
import BatteryFeaturesInput from "./BatteryFeaturesInput";
import { API_ENDPOINTS } from "../../config/api";

interface SolarBattery {
  _id: string;
  name: string;
  description: string;
  capacity: string;
  image: string;
  warranty: string;
  efficiency: string;
  cycles: string;
  priceFrom: string;
  features: string[];
  createdAt: string;
  updatedAt: string;
}

const BatteryManager: React.FC = () => {
  const [batteries, setBatteries] = useState<SolarBattery[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );
  const [editingBattery, setEditingBattery] = useState<SolarBattery | null>(
    null
  );
  const [showForm, setShowForm] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    capacity: "",
    image: "",
    warranty: "",
    efficiency: "",
    cycles: "",
    priceFrom: "",
    features: [""],
  });

  useEffect(() => {
    fetchBatteries();
  }, []);

  const fetchBatteries = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(API_ENDPOINTS.SOLAR_BATTERIES);
      if (response.ok) {
        const data = await response.json();
        setBatteries(data);
      } else {
        const errorMessage = "Error fetching batteries.";
        setMessage(errorMessage);
        setMessageType("error");
      }
    } catch (error) {
      const errorMessage = "Error fetching batteries.";
      setMessage(errorMessage);
      setMessageType("error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData((prev) => ({
      ...prev,
      features: newFeatures,
    }));
  };

  const addFeature = () => {
    setFormData((prev) => ({
      ...prev,
      features: [...prev.features, ""],
    }));
  };

  const removeFeature = (index: number) => {
    if (formData.features.length > 1) {
      const newFeatures = formData.features.filter((_, i) => i !== index);
      setFormData((prev) => ({
        ...prev,
        features: newFeatures,
      }));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      const errorMessage = "Please select a valid image file.";
      setMessage(errorMessage);
      setMessageType("error");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      const errorMessage = "File size must be less than 5MB.";
      setMessage(errorMessage);
      setMessageType("error");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const base64 = e.target?.result as string;
      setFormData((prev) => ({
        ...prev,
        image: base64,
      }));
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      capacity: "",
      image: "",
      warranty: "",
      efficiency: "",
      cycles: "",
      priceFrom: "",
      features: [""],
    });
    setEditingBattery(null);
    setShowForm(false); // Ensure form is hidden on reset
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleEdit = (battery: SolarBattery) => {
    setFormData({
      name: battery.name,
      description: battery.description,
      capacity: battery.capacity,
      image: battery.image,
      warranty: battery.warranty,
      efficiency: battery.efficiency,
      cycles: battery.cycles,
      priceFrom: battery.priceFrom,
      features: battery.features.length > 0 ? battery.features : [""],
    });
    setEditingBattery(battery);
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.description ||
      !formData.capacity ||
      !formData.image ||
      !formData.warranty ||
      !formData.efficiency ||
      !formData.cycles ||
      !formData.priceFrom
    ) {
      const errorMessage = "All fields are required.";
      setMessage(errorMessage);
      setMessageType("error");
      return;
    }

    const filteredFeatures = formData.features.filter(
      (feature) => feature.trim() !== ""
    );
    if (filteredFeatures.length === 0) {
      const errorMessage = "At least one feature is required.";
      setMessage(errorMessage);
      setMessageType("error");
      return;
    }

    try {
      setIsSubmitting(true);
      setMessage("");

      const url = editingBattery
        ? `${API_ENDPOINTS.SOLAR_BATTERIES}/${editingBattery._id}`
        : API_ENDPOINTS.SOLAR_BATTERIES;

      const method = editingBattery ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          features: filteredFeatures,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage(result.message);
        setMessageType("success");
        fetchBatteries();
        resetForm();
      } else {
        const errorMessage = result.error || "Failed to save battery";
        setMessage(errorMessage);
        setMessageType("error");
      }
    } catch (error) {
      const errorMessage = "Error saving battery. Please try again.";
      setMessage(errorMessage);
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this battery?")) return;

    try {
      const response = await fetch(`${API_ENDPOINTS.SOLAR_BATTERIES}/${id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (response.ok) {
        setMessage(result.message);
        setMessageType("success");
        fetchBatteries();
      } else {
        const errorMessage = result.error || "Failed to delete battery";
        setMessage(errorMessage);
        setMessageType("error");
      }
    } catch (error) {
      const errorMessage = "Error deleting battery. Please try again.";
      setMessage(errorMessage);
      setMessageType("error");
    }
  };

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Solar Battery Management
            </h2>

      {/* Message Display */}
      {message && (
        <div
          className={`mb-4 sm:mb-6 p-3 sm:p-4 rounded-lg ${
            messageType === "success"
              ? "bg-green-100 text-green-800 border border-green-200"
              : "bg-red-100 text-red-800 border border-red-200"
          }`}
        >
          <div className="flex items-center">
            <Icon
              name={messageType === "success" ? "check" : "alert"}
              className="h-4 w-4 sm:h-5 sm:w-5 mr-2 flex-shrink-0"
            />
            <span className="text-sm sm:text-base">{message}</span>
          </div>
        </div>
      )}

      {showForm || editingBattery ? (
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
            {editingBattery ? "Edit Battery" : "Add New Battery"}
          </h3>
          <form
            id="battery-form"
            onSubmit={handleSubmit}
            className="space-y-3 sm:space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label
                  htmlFor="battery-name"
                  className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                >
                  Battery Name *
                </label>
                <input
                  type="text"
                  id="battery-name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="battery-form-input w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g., Tesla Powerwall 2"
                />
              </div>

              <div>
                <label
                  htmlFor="capacity"
                  className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                >
                  Capacity *
                </label>
                <input
                  type="text"
                  id="capacity"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g., 13.5kWh"
                />
              </div>

              <div>
                <label
                  htmlFor="warranty"
                  className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                >
                  Warranty *
                </label>
                <input
                  type="text"
                  id="warranty"
                  name="warranty"
                  value={formData.warranty}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g., 10 years"
                />
              </div>

              <div>
                <label
                  htmlFor="efficiency"
                  className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                >
                  Efficiency *
                </label>
                <input
                  type="text"
                  id="efficiency"
                  name="efficiency"
                  value={formData.efficiency}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g., 90%"
                />
              </div>

              <div>
                <label
                  htmlFor="cycles"
                  className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                >
                  Cycles *
                </label>
                <input
                  type="text"
                  id="cycles"
                  name="cycles"
                  value={formData.cycles}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g., 6000+"
                />
              </div>

              <div>
                <label
                  htmlFor="priceFrom"
                  className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
                >
                  Price From *
                </label>
                <input
                  type="text"
                  id="priceFrom"
                  name="priceFrom"
                  value={formData.priceFrom}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="e.g., $12,000"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="description"
                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
              >
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-colors"
                placeholder="Describe the battery features and benefits..."
              />
            </div>

            <div>
              <label
                htmlFor="battery-image"
                className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2"
              >
                Battery Image *
              </label>
              <input
                id="battery-image"
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
              {formData.image && (
                <div className="mt-3">
                  <div className="relative inline-block">
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg border shadow-sm"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-10 rounded-lg transition-all duration-200"></div>
                  </div>
                </div>
              )}
            </div>

            {/* Features Section */}
            <BatteryFeaturesInput
              features={formData.features}
              onFeatureChange={handleFeatureChange}
              onAddFeature={addFeature}
              onRemoveFeature={removeFeature}
            />

            {/* Ensure spacing before buttons */}
            <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 justify-end mt-4">
              <button
                type="button"
                onClick={resetForm}
                className="w-full xs:w-auto px-4 py-2 text-sm sm:text-base border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 hover:shadow-sm transition-all duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="battery-form"
                disabled={isSubmitting}
                className={`w-full xs:w-auto px-4 py-2 text-sm sm:text-base rounded-lg font-medium transition-all duration-200 ${
                  isSubmitting
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-md"
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="battery-loading-spinner rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-white mr-2"></div>
                    <span className="text-xs sm:text-sm">
                      {editingBattery ? "Updating..." : "Creating..."}
                    </span>
                  </div>
                ) : (
                  <span className="text-xs sm:text-sm">
                    {editingBattery ? "Update Battery" : "Create Battery"}
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-sm sm:text-base text-gray-600">
                Manage solar battery products displayed on your website
              </p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center sm:justify-start whitespace-nowrap"
            >
              <Icon name="plus" className="h-4 w-4 mr-2" />
              <span className="hidden xs:inline">Add Battery</span>
              <span className="xs:hidden">Add</span>
            </button>
          </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        {batteries.map((battery) => (
          <div
            key={battery._id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
          >
                <div className="h-40 sm:h-48 overflow-hidden flex-shrink-0">
              <img
                src={battery.image}
                alt={battery.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
                <div className="p-3 sm:p-4 flex-grow flex flex-col">
              <h3 className="font-semibold text-base sm:text-lg text-gray-900 mb-2 line-clamp-1">
                {battery.name}
              </h3>
                  <p className="text-gray-600 text-xs sm:text-sm mb-3 line-clamp-2 flex-grow">
                {battery.description}
              </p>

              <div className="grid grid-cols-2 gap-1 sm:gap-2 text-xs text-gray-600 mb-3 sm:mb-4">
                <div className="truncate">
                  <strong>Capacity:</strong> {battery.capacity}
                </div>
                <div className="truncate">
                  <strong>Warranty:</strong> {battery.warranty}
                </div>
                <div className="truncate">
                  <strong>Efficiency:</strong> {battery.efficiency}
                </div>
                <div className="truncate">
                  <strong>Cycles:</strong> {battery.cycles}
                </div>
              </div>

              <div className="text-sm sm:text-lg font-bold text-blue-600 mb-3 sm:mb-4 truncate">
                From {battery.priceFrom}
              </div>

                  <div className="flex flex-col xs:flex-row gap-2 mt-auto">
                <button
                  onClick={() => handleEdit(battery)}
                  className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-xs sm:text-sm hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  <Icon
                    name="edit"
                    className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2"
                  />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(battery._id)}
                  className="flex-1 bg-red-600 text-white px-3 py-2 rounded text-xs sm:text-sm hover:bg-red-700 transition-colors flex items-center justify-center"
                >
                  <Icon
                    name="trash"
                    className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2"
                  />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {batteries.length === 0 && (
        <div className="text-center py-8 sm:py-12">
          <Icon
            name="battery"
            className="h-12 w-12 sm:h-16 sm:w-16 text-gray-400 mx-auto mb-4"
          />
          <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">
            No batteries found
          </h3>
          <p className="text-sm sm:text-base text-gray-600 mb-4 px-4">
            Get started by adding your first solar battery product.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
          >
            Add Your First Battery
          </button>
        </div>
      )}
        </>
      )}
    </div>
  );
};

export default BatteryManager;