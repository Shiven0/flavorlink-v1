import { getAllRestaurants, getUserRestaurants } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus, MapPin, Settings, User, TrendingUp, Store, Users, ExternalLink } from 'lucide-react';
import { auth } from '@/lib/auth';
import { RestaurantStatusToggle } from '@/components/dashboard/RestaurantStatusToggle';

export default async function DashboardPage() {
    const session = await auth();
    const isAdmin = session?.user?.role === 'ADMIN';
    const isOwner = session?.user?.role === 'OWNER';

    const restaurants = isAdmin
        ? await getAllRestaurants()
        : await getUserRestaurants();

    const activeRestaurants = restaurants.filter(r => r.isActive).length;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Section */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                        {isAdmin ? 'Admin Overview' : 'My Restaurant'}
                    </h1>
                    <p className="text-muted-foreground mt-2 text-lg">
                        {isAdmin ? 'Monitor performance and manage restaurant approvals.' : 'Manage your restaurant details, menu, and orders.'}
                    </p>
                </div>
                {(isAdmin || (isOwner && restaurants.length === 0)) && (
                    <Link href="/dashboard/restaurants/new">
                        <Button className="bg-orange-600 hover:bg-orange-700 shadow-md shadow-orange-900/10">
                            <Plus className="mr-2 h-4 w-4" /> Add Restaurant
                        </Button>
                    </Link>
                )}
            </div>

            {/* Admin Stats Row */}
            {isAdmin && (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Restaurants</CardTitle>
                            <Store className="h-4 w-4 text-orange-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{restaurants.length}</div>
                            <p className="text-xs text-muted-foreground">All registered venues</p>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Active Venues</CardTitle>
                            <TrendingUp className="h-4 w-4 text-green-600" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{activeRestaurants}</div>
                            <p className="text-xs text-muted-foreground">Currently serving</p>
                        </CardContent>
                    </Card>
                    <Card className="border-none shadow-sm bg-white/50 backdrop-blur-sm">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Pending Approval</CardTitle>
                            <div className="h-4 w-4 rounded-full bg-yellow-400" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{restaurants.length - activeRestaurants}</div>
                            <p className="text-xs text-muted-foreground">Requires attention</p>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Restaurants Grid */}
            {restaurants.length === 0 ? (
                <div className="flex h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white/50 backdrop-blur-sm p-12 text-center shadow-sm">
                    <div className="rounded-full bg-orange-50 p-6 mb-6">
                        <Plus className="h-10 w-10 text-orange-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">No restaurants found</h3>
                    <p className="mt-3 text-base text-gray-500 max-w-sm mx-auto">
                        {isAdmin ? 'No restaurants have been created yet.' : 'Get started by creating your first restaurant to manage menus and orders.'}
                    </p>
                    {(isAdmin || isOwner) && (
                        <div className="mt-8">
                            <Link href="/dashboard/restaurants/new">
                                <Button size="lg" className="bg-orange-600 hover:bg-orange-700 shadow-lg shadow-orange-900/20">
                                    Create Restaurant
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            ) : (
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {restaurants.map(async (restaurant) => {
                        return (
                            <Card key={restaurant.id} className="group flex flex-col overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 ring-1 ring-gray-200 bg-white h-full">
                                {/* Card Header with Color & Status */}
                                <div className="h-24 w-full relative" style={{ backgroundColor: restaurant.themeColor || '#f97316' }}>
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-3 py-1 text-xs font-semibold shadow-sm flex items-center gap-1.5">
                                        <div className={`w-2 h-2 rounded-full ${restaurant.isActive ? 'bg-green-500' : 'bg-yellow-500'}`} />
                                        {isAdmin ? (
                                            <RestaurantStatusToggle restaurantId={restaurant.id} initialStatus={restaurant.isActive} />
                                        ) : (
                                            <span className={restaurant.isActive ? 'text-green-700' : 'text-yellow-700'}>
                                                {restaurant.isActive ? 'Active' : 'Pending'}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <CardHeader className="pb-2 pt-6 px-6 relative">
                                    <div className="absolute -top-8 left-6 bg-white p-1 rounded-xl shadow-md">
                                        <div className="h-12 w-12 rounded-lg bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-400">
                                            {restaurant.name[0].toUpperCase()}
                                        </div>
                                    </div>
                                    <div className="pt-2">
                                        <CardTitle className="text-xl font-bold truncate">{restaurant.name}</CardTitle>
                                        {isAdmin && (
                                            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500 bg-gray-50 py-1 px-2 rounded-md w-fit">
                                                <User className="h-3 w-3" />
                                                <span className="truncate max-w-[150px]">{(restaurant as any).user?.name || (restaurant as any).user?.email || 'Unknown Owner'}</span>
                                            </div>
                                        )}
                                    </div>
                                </CardHeader>

                                <CardContent className="px-6 pb-6 flex-grow">
                                    <div className="space-y-3 pt-2">
                                        <div className="flex items-start text-sm text-gray-500">
                                            <MapPin className="mr-2 h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                                            <span className="line-clamp-2">{restaurant.address || 'No address provided'}</span>
                                        </div>
                                        <div className="flex items-center text-sm text-gray-500">
                                            <Link href={`/menu/${restaurant.slug}`} target="_blank" className="flex items-center hover:text-orange-600 transition-colors">
                                                <ExternalLink className="mr-2 h-4 w-4 text-gray-400" />
                                                <span className="truncate font-mono text-xs bg-gray-100 px-1.5 py-0.5 rounded">{restaurant.slug}</span>
                                            </Link>
                                        </div>
                                    </div>
                                </CardContent>

                                <CardFooter className="bg-gray-50/50 p-4 flex gap-3 mt-auto border-t border-gray-100">
                                    <Link href={`/dashboard/restaurants/${restaurant.id}/menu`} className="flex-1">
                                        <Button className="w-full bg-white text-gray-700 border border-gray-200 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 transition-all font-medium">
                                            Manage Menu
                                        </Button>
                                    </Link>
                                    <Link href={`/dashboard/restaurants/${restaurant.id}/settings`}>
                                        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-900 hover:bg-white hover:shadow-sm">
                                            <Settings className="h-5 w-5" />
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        )
                    })}
                </div>
            )}
        </div>
    );
}
