import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600" rel="stylesheet" />
            </Head>
            <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
                {/* Header */}
                <header className="w-full px-6 py-4">
                    <nav className="mx-auto flex max-w-7xl items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600">
                                <span className="text-lg">🚗</span>
                            </div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">SparkleWash</h1>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
                                    >
                                        Get Started
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </header>

                {/* Hero Section */}
                <main className="flex-1">
                    <div className="mx-auto max-w-7xl px-6 py-12 lg:py-20">
                        <div className="text-center">
                            <h1 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-white">
                                🚗✨ Professional Car Wash
                                <span className="block text-blue-600">Booking Made Easy</span>
                            </h1>
                            <p className="mx-auto mb-8 max-w-2xl text-lg leading-8 text-gray-600 dark:text-gray-300">
                                Book your car wash appointment online! Choose from exterior wash, interior cleaning, 
                                full detail packages and more. Professional service with convenient scheduling.
                            </p>
                            <div className="flex items-center justify-center gap-x-6">
                                {auth.user ? (
                                    <>
                                        <Link
                                            href={route('bookings.create')}
                                            className="rounded-lg bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
                                        >
                                            Book Now 📅
                                        </Link>
                                        <Link
                                            href={route('services.index')}
                                            className="text-base font-semibold leading-6 text-gray-900 dark:text-white hover:text-blue-600 transition-colors"
                                        >
                                            View Services <span aria-hidden="true">→</span>
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href={route('register')}
                                            className="rounded-lg bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
                                        >
                                            Get Started 🚀
                                        </Link>
                                        <Link
                                            href={route('services.index')}
                                            className="text-base font-semibold leading-6 text-gray-900 dark:text-white hover:text-blue-600 transition-colors"
                                        >
                                            View Services <span aria-hidden="true">→</span>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Features Section */}
                    <div className="bg-white py-16 dark:bg-gray-800">
                        <div className="mx-auto max-w-7xl px-6">
                            <div className="mx-auto max-w-2xl text-center">
                                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                                    Why Choose SparkleWash? ⭐
                                </h2>
                                <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-300">
                                    Professional car wash services with modern booking system
                                </p>
                            </div>
                            <div className="mx-auto mt-12 max-w-5xl">
                                <div className="grid gap-8 md:grid-cols-3">
                                    <div className="text-center">
                                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                            <span className="text-2xl">🕒</span>
                                        </div>
                                        <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Easy Scheduling</h3>
                                        <p className="text-gray-600 dark:text-gray-300">
                                            Book appointments online 24/7. Choose your preferred date and time slot.
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                            <span className="text-2xl">🧽</span>
                                        </div>
                                        <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Multiple Services</h3>
                                        <p className="text-gray-600 dark:text-gray-300">
                                            Exterior wash, interior cleaning, full detail packages, and more options.
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900">
                                            <span className="text-2xl">📱</span>
                                        </div>
                                        <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Manage Bookings</h3>
                                        <p className="text-gray-600 dark:text-gray-300">
                                            View booking history, reschedule appointments, and track service status.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Services Preview */}
                    <div className="py-16">
                        <div className="mx-auto max-w-7xl px-6">
                            <div className="mx-auto max-w-2xl text-center">
                                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
                                    Our Services 🔧
                                </h2>
                                <p className="mt-4 text-lg leading-8 text-gray-600 dark:text-gray-300">
                                    Professional car care services for every need and budget
                                </p>
                            </div>
                            <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
                                <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="mb-3 text-3xl">🚿</div>
                                    <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Exterior Wash</h3>
                                    <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">
                                        Complete exterior cleaning with soap, rinse, and dry
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-blue-600">$25</span>
                                        <span className="text-sm text-gray-500">30 minutes</span>
                                    </div>
                                </div>
                                <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="mb-3 text-3xl">🧽</div>
                                    <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Interior Cleaning</h3>
                                    <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">
                                        Thorough interior cleaning and vacuuming service
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-blue-600">$35</span>
                                        <span className="text-sm text-gray-500">45 minutes</span>
                                    </div>
                                </div>
                                <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                                    <div className="mb-3 text-3xl">✨</div>
                                    <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">Full Detail</h3>
                                    <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">
                                        Complete interior and exterior detailing package
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-blue-600">$85</span>
                                        <span className="text-sm text-gray-500">2 hours</span>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 text-center">
                                <Link
                                    href={route('services.index')}
                                    className="inline-flex items-center rounded-lg border border-gray-300 bg-white px-6 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    View All Services
                                    <span className="ml-2" aria-hidden="true">→</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-gray-900">
                    <div className="mx-auto max-w-7xl px-6 py-8">
                        <div className="text-center">
                            <div className="flex items-center justify-center space-x-2">
                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600">
                                    <span className="text-sm">🚗</span>
                                </div>
                                <span className="text-lg font-semibold text-white">SparkleWash</span>
                            </div>
                            <p className="mt-2 text-sm text-gray-400">
                                Professional car wash booking system built with ❤️ by{' '}
                                <a 
                                    href="https://app.build" 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="font-medium text-blue-400 hover:text-blue-300"
                                >
                                    app.build
                                </a>
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}