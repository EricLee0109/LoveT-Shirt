

function ColorTestSection() {
    return ( 
        <div className="min-h-screen bg-[#FCFBE6] p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-[#2946A2] mb-8">
          Color Test - Direct Values
        </h1>

        {/* Test with Direct Hex Values First */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Direct Hex Colors (Should Work)</h2>
          <div className="flex gap-4 mb-4">
            <div className="w-32 h-32 bg-[#2946A2] rounded-lg flex items-center justify-center text-white font-bold">
              Primary<br/>#2946A2
            </div>
            <div className="w-32 h-32 bg-[#F65003] rounded-lg flex items-center justify-center text-white font-bold">
              Secondary<br/>#F65003
            </div>
            <div className="w-32 h-32 bg-[#FCFBE6] border-2 border-gray-300 rounded-lg flex items-center justify-center font-bold">
              Cream<br/>#FCFBE6
            </div>
          </div>
        </div>

        {/* Test with Tailwind Classes */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Tailwind Custom Colors</h2>
          <div className="flex gap-4 mb-4">
            <div className="w-32 h-32 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold">
              primary-500
            </div>
            <div className="w-32 h-32 bg-secondary-500 rounded-lg flex items-center justify-center text-white font-bold">
              secondary-500
            </div>
            <div className="w-32 h-32 bg-cream-100 border-2 border-gray-300 rounded-lg flex items-center justify-center font-bold">
              cream-100
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Buttons</h2>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-700">
              Primary Button
            </button>
            <button className="px-6 py-3 bg-secondary-500 text-white rounded-lg font-bold hover:bg-secondary-700">
              Secondary Button
            </button>
          </div>
        </div>

        {/* T-Shirt Colors */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">T-Shirt Colors</h2>
          <div className="flex gap-3 flex-wrap">
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-white border-2 border-gray-300 rounded-full mb-2"></div>
              <p className="text-sm">White</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-black rounded-full mb-2"></div>
              <p className="text-sm">Black</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-navy rounded-full mb-2"></div>
              <p className="text-sm">Navy</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-red rounded-full mb-2"></div>
              <p className="text-sm">Red</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-blue rounded-full mb-2"></div>
              <p className="text-sm">Blue</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-green rounded-full mb-2"></div>
              <p className="text-sm">Green</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-yellow rounded-full mb-2"></div>
              <p className="text-sm">Yellow</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-pink rounded-full mb-2"></div>
              <p className="text-sm">Pink</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-tshirt-purple rounded-full mb-2"></div>
              <p className="text-sm">Purple</p>
            </div>
          </div>
        </div>

        {/* All Primary Shades */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Primary Blue - All Shades</h2>
          <div className="grid grid-cols-5 gap-2">
            <div className="bg-primary-50 h-20 rounded flex items-center justify-center text-sm">50</div>
            <div className="bg-primary-100 h-20 rounded flex items-center justify-center text-sm">100</div>
            <div className="bg-primary-200 h-20 rounded flex items-center justify-center text-sm text-white">200</div>
            <div className="bg-primary-300 h-20 rounded flex items-center justify-center text-sm text-white">300</div>
            <div className="bg-primary-400 h-20 rounded flex items-center justify-center text-sm text-white">400</div>
            <div className="bg-primary-500 h-20 rounded flex items-center justify-center text-sm text-white font-bold">500</div>
            <div className="bg-primary-600 h-20 rounded flex items-center justify-center text-sm text-white">600</div>
            <div className="bg-primary-700 h-20 rounded flex items-center justify-center text-sm text-white">700</div>
            <div className="bg-primary-800 h-20 rounded flex items-center justify-center text-sm text-white">800</div>
            <div className="bg-primary-900 h-20 rounded flex items-center justify-center text-sm text-white">900</div>
          </div>
        </div>

        {/* All Secondary Shades */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">Secondary Orange - All Shades</h2>
          <div className="grid grid-cols-5 gap-2">
            <div className="bg-secondary-50 h-20 rounded flex items-center justify-center text-sm">50</div>
            <div className="bg-secondary-100 h-20 rounded flex items-center justify-center text-sm">100</div>
            <div className="bg-secondary-200 h-20 rounded flex items-center justify-center text-sm">200</div>
            <div className="bg-secondary-300 h-20 rounded flex items-center justify-center text-sm">300</div>
            <div className="bg-secondary-400 h-20 rounded flex items-center justify-center text-sm">400</div>
            <div className="bg-secondary-500 h-20 rounded flex items-center justify-center text-sm text-white font-bold">500</div>
            <div className="bg-secondary-600 h-20 rounded flex items-center justify-center text-sm text-white">600</div>
            <div className="bg-secondary-700 h-20 rounded flex items-center justify-center text-sm text-white">700</div>
            <div className="bg-secondary-800 h-20 rounded flex items-center justify-center text-sm text-white">800</div>
            <div className="bg-secondary-900 h-20 rounded flex items-center justify-center text-sm text-white">900</div>
          </div>
        </div>

        {/* Test DEFAULT values */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4">DEFAULT Values Test</h2>
          <div className="flex gap-4">
            <div className="w-32 h-32 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              bg-primary
            </div>
            <div className="w-32 h-32 bg-secondary rounded-lg flex items-center justify-center text-white font-bold">
              bg-secondary
            </div>
            <div className="w-32 h-32 bg-cream border-2 border-gray-300 rounded-lg flex items-center justify-center font-bold">
              bg-cream
            </div>
          </div>
        </div>
      </div>
    </div>
     );
}

export default ColorTestSection;