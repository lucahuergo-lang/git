function App() {
  const [dailyGoal, setDailyGoal] = React.useState(2);
  const [trainingSessions, setTrainingSessions] = React.useState([]);
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [newSessionHours, setNewSessionHours] = React.useState('');
  const [streak, setStreak] = React.useState(3);

  const today = new Date().toLocaleDateString();

  const todaySessions = trainingSessions.filter(session => session.date === today);
  const totalHoursToday = todaySessions.reduce((sum, session) => sum + session.hours, 0);
  const progress = Math.min((totalHoursToday / dailyGoal) * 100, 100);

  // Dog mood based on progress
  const getDogMood = () => {
    if (totalHoursToday >= dailyGoal) return 'happy';
    return 'sad';
  };

  const getDogMessage = () => {
    if (totalHoursToday >= dailyGoal) return "You're the best! I'm so happy! Let's celebrate! 🎉";
    return "Please don't give up on me... I need you to train... 🥺";
  };

  const dogMood = getDogMood();

  const addTrainingSession = () => {
    if (newSessionHours && parseFloat(newSessionHours) > 0) {
      const newSession = {
        id: Date.now(),
        hours: parseFloat(newSessionHours),
        date: today,
        timestamp: new Date().toLocaleTimeString()
      };
      setTrainingSessions([newSession, ...trainingSessions]);
      setNewSessionHours('');
      setShowAddForm(false);
    }
  };

  const deleteSession = (id) => {
    setTrainingSessions(trainingSessions.filter(session => session.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            <i className="fas fa-check-circle text-indigo-600 mr-3"></i>
            Tasky
          </h1>
          <p className="text-gray-600">{today}</p>
        </div>

        {/* Dog Pet Section */}
        <div className={`rounded-2xl shadow-lg p-6 mb-6 border-4 transition-all duration-500 ${
          dogMood === 'happy' 
            ? 'bg-gradient-to-br from-green-50 to-emerald-100 border-green-300' 
            : 'bg-gradient-to-br from-gray-100 to-gray-200 border-gray-300'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="text-8xl transform transition-all duration-500" style={{
                filter: dogMood === 'sad' ? 'grayscale(50%)' : 'none'
              }}>
                {dogMood === 'happy' ? '🐕' : '🐶😭'}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-800">Buddy</h2>
                <p className="text-sm text-gray-600">Your Training Companion</p>
              </div>
            </div>

            {/* Streak with Fire Icon */}
            <div className="text-center bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl px-6 py-4 shadow-lg transform hover:scale-105 transition-transform">
              <div className="text-5xl mb-1">🔥</div>
              <div className="text-4xl font-bold text-white">{streak}</div>
              <div className="text-sm text-orange-100 font-semibold">Day Streak</div>
            </div>
          </div>

          {/* Dog Speech Bubble */}
          <div className={`rounded-2xl p-5 shadow-md relative ${
            dogMood === 'happy' ? 'bg-green-50 border-2 border-green-300' : 'bg-white border-2 border-gray-300'
          }`}>
            <div className={`absolute -top-2 left-8 w-4 h-4 transform rotate-45 ${
              dogMood === 'happy' ? 'bg-green-50 border-l-2 border-t-2 border-green-300' : 'bg-white border-l-2 border-t-2 border-gray-300'
            }`}></div>
            <p className={`font-medium text-center text-lg ${
              dogMood === 'happy' ? 'text-green-800' : 'text-gray-600'
            }`}>{getDogMessage()}</p>
          </div>

          {/* Dog Status Indicators */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className={`rounded-lg p-4 text-center transition-all ${
              dogMood === 'happy' ? 'bg-green-100' : 'bg-gray-200'
            }`}>
              <div className="text-3xl mb-1">
                {dogMood === 'happy' ? '😍' : '🐶😭'}
              </div>
              <div className="text-xs text-gray-600 font-semibold">Mood</div>
            </div>
            <div className={`rounded-lg p-4 text-center transition-all ${
              dogMood === 'happy' ? 'bg-green-100' : 'bg-gray-200'
            }`}>
              <div className="text-3xl mb-1">
                {dogMood === 'happy' ? '⚡' : '😴'}
              </div>
              <div className="text-xs text-gray-600 font-semibold">Energy</div>
            </div>
            <div className={`rounded-lg p-4 text-center transition-all ${
              dogMood === 'happy' ? 'bg-green-100' : 'bg-gray-200'
            }`}>
              <div className="text-3xl mb-1">
                {dogMood === 'happy' ? '💚' : '💔'}
              </div>
              <div className="text-xs text-gray-600 font-semibold">Health</div>
            </div>
          </div>
        </div>

        {/* Daily Goal Setting */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Daily Goal (hours)
          </label>
          <input
            type="number"
            min="0.5"
            step="0.5"
            value={dailyGoal}
            onChange={(e) => setDailyGoal(parseFloat(e.target.value) || 1)}
            className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {/* Progress Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Today's Progress</h2>
            <span className="text-2xl font-bold text-indigo-600">
              {totalHoursToday.toFixed(1)} / {dailyGoal}h
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-600 h-4 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Bubbles */}
          <div className="flex flex-wrap gap-3">
            {todaySessions.map((session) => (
              <div
                key={session.id}
                className="relative group"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg transform transition-transform hover:scale-110 cursor-pointer">
                  {session.hours}h
                </div>
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {session.timestamp}
                </div>
              </div>
            ))}
            {todaySessions.length === 0 && (
              <p className="text-gray-400 italic">No training sessions yet today</p>
            )}
          </div>

          {/* Goal Status */}
          {totalHoursToday >= dailyGoal && (
            <div className="mt-6 bg-gradient-to-r from-green-100 to-emerald-100 border-2 border-green-400 rounded-lg p-6 text-center animate-pulse">
              <div className="text-6xl mb-3">🏆</div>
              <p className="text-green-800 font-bold text-2xl mb-2">Goal Achieved!</p>
              <p className="text-green-700 text-lg">Buddy is jumping with joy! 🎉</p>
            </div>
          )}
        </div>

        {/* Add Training Button */}
        {!showAddForm && (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all mb-6"
          >
            <i className="fas fa-plus mr-2"></i>
            Add Training Session
          </button>
        )}

        {/* Add Training Form */}
        {showAddForm && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">New Training Session</h3>
            <input
              type="number"
              min="0.5"
              step="0.5"
              placeholder="Hours trained"
              value={newSessionHours}
              onChange={(e) => setNewSessionHours(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none mb-4"
              autoFocus
            />
            <div className="flex gap-3">
              <button
                onClick={addTrainingSession}
                className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewSessionHours('');
                }}
                className="flex-1 bg-gray-300 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Session History */}
        {todaySessions.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Today's Sessions</h3>
            <div className="space-y-3">
              {todaySessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between bg-gray-50 p-4 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                      {session.hours}h
                    </div>
                    <span className="text-gray-600">{session.timestamp}</span>
                  </div>
                  <button
                    onClick={() => deleteSession(session.id)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}