const Sidebar = ({ route, setRoute, navItems }) => (
  <div className="w-16 md:w-20 bg-white border-r min-h-screen">
    <nav className="py-4">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setRoute(item.id)}
          className={`w-full py-4 flex flex-col items-center gap-1 transition-colors ${
            route === item.id
              ? 'text-blue-600 bg-blue-50'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <item.icon className="w-6 h-6" />
          <span className="text-xs hidden md:block">{item.label}</span>
        </button>
      ))}
    </nav>
  </div>
);

export default Sidebar;