import React, { useState } from 'react';
import Icon from '../Icon';
import AdsManager from './AdsManager';
import PasswordManager from './PasswordManager';
import BatteryManager from './BatteryManager';
import SolarPackageManager from './SolarPackageManager';
import { useSession } from '../../hooks/useSession';

interface AdminDashboardProps {
  onLogout: () => void;
}

type TabType = 'ads' | 'batteries' | 'solarPackages' | 'account';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const { formattedRemainingTime, remainingTime, extendSession } = useSession();
  const [activeTab, setActiveTab] = useState<TabType>('ads');

  const tabs = [
    { id: 'ads' as TabType, name: 'Ads', icon: 'megaphone' },
    { id: 'batteries' as TabType, name: 'Batteries', icon: 'battery' },
    { id: 'solarPackages' as TabType, name: 'Solar Packages', icon: 'solar' },
    { id: 'account' as TabType, name: 'Account', icon: 'user' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'ads':
        return <AdsManager />;
      case 'batteries':
        return <BatteryManager />;
      case 'solarPackages':
        return <SolarPackageManager />;
      case 'account':
        return <PasswordManager />;
      default:
        return <AdsManager />;
    }
  };

  const isSessionExpiring = remainingTime < 300;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 xl:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center min-w-0">
              <Icon name="shield" className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 mr-2 sm:mr-3 flex-shrink-0" />
              <h1 className="text-base sm:text-xl font-semibold text-gray-900 truncate">
                <span className="hidden sm:inline">KP Solar Admin</span>
                <span className="sm:hidden">Admin</span>
              </h1>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Session Timer */}
              <div className="flex items-center px-2 sm:px-3 py-1 sm:py-2 bg-gray-100 rounded-lg">
                <Icon name="clock" className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 text-gray-600 flex-shrink-0" />
                <span className={`text-xs sm:text-sm font-medium ${
                  isSessionExpiring ? 'text-red-600' : 'text-gray-700'
                }`}>
                  <span className="hidden sm:inline">{formattedRemainingTime}</span>
                  <span className="sm:hidden">{Math.floor(remainingTime / 60)}m</span>
                </span>
                {isSessionExpiring && (
                  <button
                    onClick={extendSession}
                    className="ml-1 sm:ml-2 px-1 sm:px-2 py-0.5 sm:py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                  >
                    <span className="hidden sm:inline">Extend</span>
                    <span className="sm:hidden">+</span>
                  </button>
                )}
              </div>

              <button
                onClick={onLogout}
                className="flex items-center px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Icon name="logout" className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 flex-shrink-0" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 xl:px-8 py-4 sm:py-6 lg:py-8 flex flex-col">
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 flex-1 min-h-0">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0 mb-4 lg:mb-0">
            {/* Mobile Tab Navigation */}
            <div className="lg:hidden mb-4">
              <select
                value={activeTab}
                onChange={(e) => setActiveTab(e.target.value as TabType)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                {tabs.map((tab) => (
                  <option key={tab.id} value={tab.id}>
                    {tab.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Desktop Tab Navigation */}
            <nav className="hidden lg:block bg-white rounded-lg shadow-sm p-3 sm:p-4 sticky top-20">
              <ul className="space-y-1 sm:space-y-2">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center px-3 sm:px-4 py-2 sm:py-3 text-left rounded-lg transition-colors text-sm sm:text-base ${
                        activeTab === tab.id
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon name={tab.icon} className="h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3 flex-shrink-0" />
                      <span className="truncate">{tab.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <section className="flex-1 min-w-0 overflow-x-auto overflow-y-auto bg-white rounded-lg shadow-sm p-2 sm:p-4 flex flex-col">
            {renderTabContent()}
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
