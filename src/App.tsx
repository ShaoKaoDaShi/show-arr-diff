import React from 'react';
import { DiffDisplay } from './components/DiffDisplay';

function App() {
  // Array diff example
  const oldArray = ['peishuangheng', 'bijiayao'];
  const newArray = ['peishuangheng', 'bijiayao', 'zhangfei.ferry'];

  // Object diff example
  const oldObject = {
    name: 'John Doe',
    age: 30,
    address: {
      city: 'New York',
      country: 'USA'
    }
  };

  const newObject = {
    name: 'John Doe',
    age: 31,
    address: {
      city: 'Los Angeles',
      country: 'USA'
    }
  };

  // Constants diff example
  const oldConstants = {
    API_URL: 'https://api.example.com',
    MAX_RETRIES: 3,
    TIMEOUT: 5000
  };

  const newConstants = {
    API_URL: 'https://api.example.com/v2',
    MAX_RETRIES: 5,
    TIMEOUT: 5000
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Comprehensive Diff Comparison</h1>
        <DiffDisplay
          oldArray={oldArray}
          newArray={newArray}
          oldObject={oldObject}
          newObject={newObject}
          oldConstants={oldConstants}
          newConstants={newConstants}
        />
      </div>
    </div>
  );
}

export default App;