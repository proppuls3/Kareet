/**
 * CODEFILE SCHEMA
 * ---------------------------------------------------------------------------
 * @filename pulse-canvas/src/app/(admin)/admin/page.tsx
 * @purpose Core logic and UI components.
 * ---------------------------------------------------------------------------
 */

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-900 p-8 text-white">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex justify-between items-center border-b border-slate-700 pb-4">
          <div>
            <h1 className="text-3xl font-bold text-red-500">Pulse SuperAdmin</h1>
            <p className="mt-2 text-sm text-slate-400">Zero-Trust Secured Route. Manage platform analytics and core ad streaming.</p>
          </div>
          <button className="bg-red-600 text-white px-4 py-2 rounded-md font-medium shadow-sm hover:bg-red-700">
            Publish Platform Article
          </button>
        </header>

        {/* Global Overview */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 mb-8">
          <div className="bg-slate-800 overflow-hidden rounded-lg px-4 py-5 sm:p-6 border border-slate-700">
            <dt className="text-sm font-medium text-slate-400 truncate">Total Users</dt>
            <dd className="mt-1 text-3xl font-semibold text-white">1,492</dd>
          </div>
          <div className="bg-slate-800 overflow-hidden rounded-lg px-4 py-5 sm:p-6 border border-slate-700">
            <dt className="text-sm font-medium text-slate-400 truncate">Active Elite Subscriptions</dt>
            <dd className="mt-1 text-3xl font-semibold text-white">340</dd>
          </div>
          <div className="bg-slate-800 overflow-hidden rounded-lg px-4 py-5 sm:p-6 border border-slate-700">
            <dt className="text-sm font-medium text-slate-400 truncate">Articles in DB</dt>
            <dd className="mt-1 text-3xl font-semibold text-white">12,045</dd>
          </div>
          <div className="bg-slate-800 overflow-hidden rounded-lg px-4 py-5 sm:p-6 border border-slate-700">
            <dt className="text-sm font-medium text-slate-400 truncate">Global Pageviews (Today)</dt>
            <dd className="mt-1 text-3xl font-semibold text-white">84,210</dd>
          </div>
        </div>

        {/* User Management */}
        <div className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 mt-8">
          <div className="px-6 py-4 border-b border-slate-700">
            <h2 className="text-xl font-medium text-white">Recent Accounts</h2>
          </div>
          <ul className="divide-y divide-slate-700">
            <li className="p-6 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-white">john@proptech.com</h3>
                <p className="text-sm text-slate-400 mt-1">Tier: <span className="text-purple-400 font-medium">Elite</span></p>
              </div>
              <button className="text-sm text-red-400 hover:text-red-300 font-medium">Revoke Access</button>
            </li>
            <li className="p-6 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-white">sarah@demo.com</h3>
                <p className="text-sm text-slate-400 mt-1">Tier: <span className="text-gray-400 font-medium">Free</span></p>
              </div>
              <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">Upgrade to Lite</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
