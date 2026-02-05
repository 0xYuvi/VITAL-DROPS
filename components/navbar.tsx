"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";  // Added usePathname
import { Button } from "@/components/ui/button";
import { Droplet, User, LogOut, Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userType, setUserType] = useState("");
  const router = useRouter();
  const pathname = usePathname(); // Added to get current path
  const isDashboardPage = pathname?.startsWith('/dashboard') || false; // Check if on dashboard

  useEffect(() => {
    const authToken = localStorage.getItem("authToken");
    const storedUserName = localStorage.getItem("userName");
    const storedUserType = localStorage.getItem("userType");
    setIsLoggedIn(!!authToken);
    setUserName(storedUserName || "");
    setUserType(storedUserType || "");
  }, [pathname]); // Added pathname to dependency array to recheck on route changes

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("userType");
    setIsLoggedIn(false);
    router.push("/auth");
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-[100]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link 
            href={isLoggedIn ? `/dashboard/${userType}` : "/"} 
            className="flex items-center space-x-3"
          >
            <Droplet className="h-8 w-8 text-red-700" />
            <span className="font-bold text-xl text-gray-900 tracking-tight">
              Vital Drops
            </span>
          </Link>

          {/* Desktop Navigation - Hide on dashboard pages */}
          {!isDashboardPage && (
            <nav className="hidden md:flex items-center space-x-8">
              {(isLoggedIn ? userType === "donor" : true) && (
                <Link
                  href={isLoggedIn ? `/dashboard/${userType}` : "/donor"}
                  className="text-sm font-medium text-gray-600 hover:text-red-700 transition-colors"
                >
                  For Donors
                </Link>
              )}
              {(isLoggedIn ? userType === "recipient" : true) && (
                <Link
                  href={isLoggedIn ? `/dashboard/${userType}` : "/recipient"}
                  className="text-sm font-medium text-gray-600 hover:text-red-700 transition-colors"
                >
                  For Recipients
                </Link>
              )}
              {(isLoggedIn ? userType === "hospital" : true) && (
                <Link
                  href={isLoggedIn ? `/dashboard/${userType}` : "/hospital"}
                  className="text-sm font-medium text-gray-600 hover:text-red-700 transition-colors"
                >
                  For Hospitals
                </Link>
              )}
            </nav>
          )}

          {/* Show login/signup buttons or user menu when not on dashboard */}
          {!isDashboardPage && (
            <div className="flex items-center">
              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center space-x-2"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-red-100 text-red-700">
                          {userName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{userName}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      onClick={() => router.push(`/dashboard/${userType}`)}
                    >
                      <Droplet className="mr-2 h-4 w-4" />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => router.push(`/${userType}/settings`)}
                    >
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link href="/auth">
                    <Button variant="ghost">Login</Button>
                  </Link>
                  <Link href="/auth/signup">
                    <Button className="bg-red-700 hover:bg-red-800 text-white">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button - Show only when not on dashboard */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden ml-4"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          )}
          {isDashboardPage && (
            <div className="flex items-center">
              {/* Mobile Menu Button - Show only when on dashboard */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu - Conditionally show based on dashboard page */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            {!isDashboardPage && (
              <nav className="flex flex-col space-y-4">
                {(isLoggedIn ? userType === "donor" : true) && (
                  <Link
                    href={isLoggedIn ? `/dashboard/${userType}` : "/donor"}
                    className="text-sm font-medium text-gray-600 hover:text-red-700 transition-colors"
                  >
                    For Donors
                  </Link>
                )}
                {(isLoggedIn ? userType === "recipient" : true) && (
                  <Link
                    href={isLoggedIn ? `/dashboard/${userType}` : "/recipient"}
                    className="text-sm font-medium text-gray-600 hover:text-red-700 transition-colors"
                  >
                    For Recipients
                  </Link>
                )}
                {(isLoggedIn ? userType === "hospital" : true) && (
                  <Link
                    href={isLoggedIn ? `/dashboard/${userType}` : "/hospital"}
                    className="text-sm font-medium text-gray-600 hover:text-red-700 transition-colors"
                  >
                    For Hospitals
                  </Link>
                )}
                {isLoggedIn ? (
                  <>
                    <Button
                      variant="ghost"
                      className="justify-start"
                      onClick={() => router.push(`/dashboard/${userType}`)}
                    >
                      <Droplet className="mr-2 h-4 w-4" />
                      Dashboard
                    </Button>
                    <Button
                      variant="ghost"
                      className="justify-start"
                      onClick={() => router.push(`/${userType}/settings`)}
                    >
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Button>
                    <Button
                      variant="ghost"
                      className="justify-start text-red-600"
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <Link href="/auth">
                      <Button variant="ghost" className="w-full">
                        Login
                      </Button>
                    </Link>
                    <Link href="/auth/signup">
                      <Button className="w-full bg-red-700 hover:bg-red-800 text-white">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                )}
              </nav>
            )}
            {isDashboardPage && (
              <nav className="flex flex-col space-y-4">
                {isLoggedIn ? (
                  <>
                    <Button
                      variant="ghost"
                      className="justify-start"
                      onClick={() => router.push(`/dashboard/${userType}`)}
                    >
                      <Droplet className="mr-2 h-4 w-4" />
                      Dashboard
                    </Button>
                    <Button
                      variant="ghost"
                      className="justify-start"
                      onClick={() => router.push(`/${userType}/settings`)}
                    >
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Button>
                    <Button
                      variant="ghost"
                      className="justify-start text-red-600"
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <Link href="/auth">
                      <Button variant="ghost" className="w-full">
                        Login
                      </Button>
                    </Link>
                  </div>
                )}
              </nav>
            )}
          </div>
        )}
      </div>
    </header>
  );
}