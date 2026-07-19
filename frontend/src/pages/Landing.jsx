import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    Wallet,
    TrendingUp,
    TrendingDown,
    PieChart,
    Shield,
    Users,
    ArrowRight,
    LogIn,
    UserPlus,
    CheckCircle,
    DollarSign,
    Calendar,
    BarChart3,
    CreditCard,
    Smartphone,
    Zap,
    Award
} from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is already logged in
        const userId = localStorage.getItem('user_id');
        if (userId) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const features = [
        {
            icon: TrendingUp,
            title: 'Track Income',
            description: 'Easily record and monitor all your income sources'
        },
        {
            icon: TrendingDown,
            title: 'Manage Expenses',
            description: 'Keep track of every expense with detailed categories'
        },
        {
            icon: Calendar,
            title: 'Monthly Overview',
            description: 'Get a clear picture of your monthly financial health'
        },
        {
            icon: Smartphone,
            title: 'Responsive Design',
            description: 'Access your finances from any device, anywhere'
        }
    ];

    const stats = [
        { value: '1000+', label: 'Active Users' },
        { value: '₹10M+', label: 'Total Tracked' },
        { value: '98%', label: 'Satisfaction Rate' },
        { value: '24/7', label: 'Support Available' }
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation Bar */}
            <nav className="bg-white shadow-sm fixed w-full top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <Wallet className="w-8 h-8 text-blue-600" />
                            <span className="text-xl font-bold text-gray-800">Expense Tracker</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link
                                to="/login"
                                className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition duration-200"
                            >
                                <LogIn className="w-4 h-4" />
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 shadow-md hover:shadow-lg"
                            >
                                <UserPlus className="w-4 h-4" />
                                Register
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-24 pb-16 md:pt-32 md:pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full">
                                <Award className="w-5 h-5" />
                                <span className="text-sm font-medium">Smart Finance Management</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                                Take Control of Your{' '}
                                <span className="text-blue-600">Finances</span>
                            </h1>
                            <p className="text-lg md:text-xl text-gray-600 max-w-lg">
                                Track your income, manage expenses, and achieve your financial goals with our powerful and intuitive expense tracker.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/register"
                                    className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 shadow-lg hover:shadow-xl text-lg font-medium"
                                >
                                    Get Started
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link
                                    to="/login"
                                    className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition duration-200 text-lg font-medium"
                                >
                                    <LogIn className="w-5 h-5" />
                                    Sign In
                                </Link>
                            </div>
          
                        </div>
                        <div className="hidden lg:block">
                            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 shadow-2xl">
                                <div className="bg-white rounded-xl p-6 shadow-inner">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <Wallet className="w-6 h-6 text-blue-600" />
                                            <span className="font-semibold">Dashboard Preview</span>
                                        </div>
                                        
                                    </div>
                                    <div className="grid grid-cols-3 gap-3 mb-4">
                                        <div className="bg-green-50 p-3 rounded-lg">
                                            <p className="text-xs text-gray-500">Income</p>
                                            <p className="text-sm font-bold text-green-600">₹45,000</p>
                                        </div>
                                        <div className="bg-red-50 p-3 rounded-lg">
                                            <p className="text-xs text-gray-500">Expense</p>
                                            <p className="text-sm font-bold text-red-600">₹32,000</p>
                                        </div>
                                        <div className="bg-blue-50 p-3 rounded-lg">
                                            <p className="text-xs text-gray-500">Balance</p>
                                            <p className="text-sm font-bold text-blue-600">₹13,000</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                <span className="text-sm">Salary</span>
                                            </div>
                                            <span className="text-sm font-semibold text-green-600">+₹25,000</span>
                                        </div>
                                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                                <span className="text-sm">Rent</span>
                                            </div>
                                            <span className="text-sm font-semibold text-red-600">-₹10,000</span>
                                        </div>
                                        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                                <span className="text-sm">Freelance</span>
                                            </div>
                                            <span className="text-sm font-semibold text-green-600">+₹8,000</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Why Choose Expense Tracker?
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Everything you need to manage your finances effectively in one place
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 group"
                                >
                                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                                        <Icon className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Ready to Take Control of Your Finances?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Join thousands of users who are already managing their expenses smarter
                    </p>
                    <Link
                        to="/register"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition duration-200 shadow-lg hover:shadow-xl text-lg font-medium"
                    >
                        <UserPlus className="w-5 h-5" />
                        Create Free Account
                        <ArrowRight className="w-5 h-5" />
                    </Link>
        
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center gap-2 mb-4 md:mb-0">
                            <Wallet className="w-6 h-6 text-blue-400" />
                            <span className="text-lg font-semibold">Expense Tracker</span>
                        </div>
                        <div className="flex gap-6 text-sm text-gray-400">
                            <Link to="/login" className="hover:text-white transition-colors">Login</Link>
                            <Link to="/register" className="hover:text-white transition-colors">Register</Link>
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        </div>
                        <div className="text-sm text-gray-500 mt-4 md:mt-0">
                            © 2026 Expense Tracker. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;