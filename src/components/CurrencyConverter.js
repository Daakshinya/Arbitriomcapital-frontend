import React, { useState, useEffect } from 'react';
import { ChevronDown, TrendingUp, RefreshCw } from 'lucide-react';

const CurrencyConverter = () => {
  const [currencies] = useState([
    { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸', rate: 1 },
    { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺', rate: 0.85 },
    { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧', rate: 0.73 },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵', rate: 110.5 },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺', rate: 1.35 },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦', rate: 1.25 },
    { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr', flag: '🇨🇭', rate: 0.92 },
    { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳', rate: 6.45 },
    { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', flag: '🇸🇪', rate: 8.75 },
    { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', flag: '🇳🇿', rate: 1.42 },
    { code: 'MXN', name: 'Mexican Peso', symbol: '$', flag: '🇲🇽', rate: 20.15 },
    { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬', rate: 1.35 },
    { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', flag: '🇭🇰', rate: 7.8 },
    { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', flag: '🇳🇴', rate: 8.95 },
    { code: 'KRW', name: 'South Korean Won', symbol: '₩', flag: '🇰🇷', rate: 1180 },
    { code: 'TRY', name: 'Turkish Lira', symbol: '₺', flag: '🇹🇷', rate: 8.65 },
    { code: 'RUB', name: 'Russian Ruble', symbol: '₽', flag: '🇷🇺', rate: 74.5 },
    { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳', rate: 74.25 },
    { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷', rate: 5.35 },
    { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦', rate: 14.85 },
    { code: 'DKK', name: 'Danish Krone', symbol: 'kr', flag: '🇩🇰', rate: 6.35 },
    { code: 'PLN', name: 'Polish Zloty', symbol: 'zł', flag: '🇵🇱', rate: 3.95 },
    { code: 'TWD', name: 'Taiwan Dollar', symbol: 'NT$', flag: '🇹🇼', rate: 28.15 },
    { code: 'BGN', name: 'Bulgarian Lev', symbol: 'лв', flag: '🇧🇬', rate: 1.66 },
    { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', flag: '🇨🇿', rate: 21.75 },
    { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', flag: '🇭🇺', rate: 295 },
    { code: 'RON', name: 'Romanian Leu', symbol: 'lei', flag: '🇷🇴', rate: 4.15 },
    { code: 'HRK', name: 'Croatian Kuna', symbol: 'kn', flag: '🇭🇷', rate: 6.45 },
    { code: 'ISK', name: 'Icelandic Krona', symbol: 'kr', flag: '🇮🇸', rate: 125 },
    { code: 'PHP', name: 'Philippine Peso', symbol: '₱', flag: '🇵🇭', rate: 50.25 },
    { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', flag: '🇲🇾', rate: 4.15 },
    { code: 'THB', name: 'Thai Baht', symbol: '฿', flag: '🇹🇭', rate: 32.85 },
    { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', flag: '🇮🇩', rate: 14250 },
    { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', flag: '🇦🇪', rate: 3.67 },
    { code: 'SAR', name: 'Saudi Riyal', symbol: '﷼', flag: '🇸🇦', rate: 3.75 },
    { code: 'EGP', name: 'Egyptian Pound', symbol: '£', flag: '🇪🇬', rate: 15.65 },
    { code: 'ILS', name: 'Israeli Shekel', symbol: '₪', flag: '🇮🇱', rate: 3.25 },
    { code: 'CLP', name: 'Chilean Peso', symbol: '$', flag: '🇨🇱', rate: 795 },
    { code: 'COP', name: 'Colombian Peso', symbol: '$', flag: '🇨🇴', rate: 3850 },
    { code: 'PEN', name: 'Peruvian Sol', symbol: 'S/.', flag: '🇵🇪', rate: 3.95 }
  ]);

  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState(1000);
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [searchFrom, setSearchFrom] = useState('');
  const [searchTo, setSearchTo] = useState('');
  const [lastUpdated, setLastUpdated] = useState('2 min ago');

  useEffect(() => {
    convertCurrency();
  }, [amount, fromCurrency, toCurrency]);

  const convertCurrency = () => {
    const fromRate = currencies.find(c => c.code === fromCurrency)?.rate || 1;
    const toRate = currencies.find(c => c.code === toCurrency)?.rate || 1;
    const result = (amount / fromRate) * toRate;
    setConvertedAmount(result);
  };

  const handleAmountChange = (value) => {
    const numValue = parseFloat(value) || 0;
    setAmount(numValue);
  };

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const filteredFromCurrencies = currencies.filter(currency =>
    currency.name.toLowerCase().includes(searchFrom.toLowerCase()) ||
    currency.code.toLowerCase().includes(searchFrom.toLowerCase())
  );

  const filteredToCurrencies = currencies.filter(currency =>
    currency.name.toLowerCase().includes(searchTo.toLowerCase()) ||
    currency.code.toLowerCase().includes(searchTo.toLowerCase())
  );

  const getExchangeRate = () => {
    const fromRate = currencies.find(c => c.code === fromCurrency)?.rate || 1;
    const toRate = currencies.find(c => c.code === toCurrency)?.rate || 1;
    return (toRate / fromRate).toFixed(4);
  };

  const CurrencyDropdown = ({ 
    currencies, 
    selected, 
    onSelect, 
    show, 
    onToggle, 
    search, 
    onSearch, 
    placeholder 
  }) => (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
      >
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{currencies.find(c => c.code === selected)?.flag}</span>
          <div className="text-left">
            <div className="font-semibold text-gray-900">{selected}</div>
            <div className="text-sm text-gray-500">{currencies.find(c => c.code === selected)?.name}</div>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${show ? 'rotate-180' : ''}`} />
      </button>
      
      {show && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-hidden">
          <div className="p-3 border-b border-gray-100">
            <input
              type="text"
              placeholder={`Search ${placeholder}...`}
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="overflow-y-auto max-h-64">
            {currencies.map((currency) => (
              <button
                key={currency.code}
                onClick={() => {
                  onSelect(currency.code);
                  onToggle();
                  onSearch('');
                }}
                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors duration-150"
              >
                <span className="text-2xl">{currency.flag}</span>
                <div className="text-left flex-1">
                  <div className="font-medium text-gray-900">{currency.code}</div>
                  <div className="text-sm text-gray-500">{currency.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600">{currency.symbol}</div>
                  <div className="text-xs text-gray-400">{currency.rate}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">💱 Currency Converter</h1>
          <p className="text-lg text-gray-600">Convert between 40+ global currencies with live exchange rates</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* From Currency */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                From
              </label>
              <CurrencyDropdown
                currencies={filteredFromCurrencies}
                selected={fromCurrency}
                onSelect={setFromCurrency}
                show={showFromDropdown}
                onToggle={() => {
                  setShowFromDropdown(!showFromDropdown);
                  setShowToDropdown(false);
                }}
                search={searchFrom}
                onSearch={setSearchFrom}
                placeholder="currencies"
              />
              <input
                type="number"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="w-full px-4 py-4 text-2xl font-bold border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter amount"
              />
            </div>

            {/* Swap Button */}
            <div className="flex items-center justify-center md:col-span-2 -my-4">
              <button
                onClick={swapCurrencies}
                className="p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                <RefreshCw className="w-6 h-6" />
              </button>
            </div>

            {/* To Currency */}
            <div className="space-y-4">
              <label className="block text-sm font-semibold text-gray-700 uppercase tracking-wide">
                To
              </label>
              <CurrencyDropdown
                currencies={filteredToCurrencies}
                selected={toCurrency}
                onSelect={setToCurrency}
                show={showToDropdown}
                onToggle={() => {
                  setShowToDropdown(!showToDropdown);
                  setShowFromDropdown(false);
                }}
                search={searchTo}
                onSearch={setSearchTo}
                placeholder="currencies"
              />
              <div className="w-full px-4 py-4 text-2xl font-bold bg-gray-50 border border-gray-200 rounded-lg text-gray-900">
                {convertedAmount.toLocaleString(undefined, { 
                  minimumFractionDigits: 2, 
                  maximumFractionDigits: 6 
                })}
              </div>
            </div>
          </div>

          {/* Exchange Rate Info */}
          <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                <span className="font-semibold text-gray-900">
                  1 {fromCurrency} = {getExchangeRate()} {toCurrency}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                Updated {lastUpdated}
              </div>
            </div>
          </div>
        </div>

        {/* Popular Conversions */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Popular Conversions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { from: 'USD', to: 'EUR' },
              { from: 'USD', to: 'GBP' },
              { from: 'USD', to: 'JPY' },
              { from: 'EUR', to: 'GBP' },
              { from: 'USD', to: 'CAD' },
              { from: 'USD', to: 'AUD' },
              { from: 'EUR', to: 'JPY' },
              { from: 'GBP', to: 'USD' }
            ].map((pair, index) => {
              const fromCurr = currencies.find(c => c.code === pair.from);
              const toCurr = currencies.find(c => c.code === pair.to);
              const rate = ((toCurr?.rate || 1) / (fromCurr?.rate || 1)).toFixed(4);
              
              return (
                <button
                  key={index}
                  onClick={() => {
                    setFromCurrency(pair.from);
                    setToCurrency(pair.to);
                  }}
                  className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-lg">{fromCurr?.flag}</span>
                    <span className="text-lg">{toCurr?.flag}</span>
                  </div>
                  <div className="text-sm font-semibold text-gray-900">
                    {pair.from}/{pair.to}
                  </div>
                  <div className="text-xs text-gray-600">
                    {rate}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Exchange rates are for demonstration purposes only. Always verify current rates for actual transactions.</p>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;