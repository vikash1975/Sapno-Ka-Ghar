import React from 'react';

const TestScroll = () => {
  return (
    <div className="flex-grow bg-background text-on-background">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-primary mb-8">Test Scroll Page</h1>
        
        <div className="space-y-8">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((section) => (
            <div key={section} className="bg-surface-container p-8 rounded-xl">
              <h2 className="text-2xl font-bold text-primary mb-4">Section {section}</h2>
              <p className="text-on-surface mb-4">
                This is test section {section} to check if scrolling is working properly. 
                Scroll down to see more sections.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="bg-surface p-4 rounded-lg">
                    <h3 className="font-semibold text-primary mb-2">Item {item}</h3>
                    <p className="text-on-surface text-sm">Test content for item {item}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">End of Page</h2>
          <p className="text-on-surface">If you can see this, scrolling is working!</p>
        </div>
      </div>
    </div>
  );
};

export default TestScroll;
