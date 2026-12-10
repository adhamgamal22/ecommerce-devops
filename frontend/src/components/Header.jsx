import { useState } from 'react';
import { Search, ShoppingCart, User } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Header = ({
  cartItems = 0,
  onCartClick,
  onLoginClick,
  onRegisterClick,
  isLoggedIn,
  onLogout,
}) => {
  const [search, setSearch] = useState('');

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <h1 className="text-2xl font-bold text-gray-900">E-commerce</h1>

        <div className="relative hidden max-w-xl flex-1 md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <nav className="flex items-center gap-2">
          {isLoggedIn ? (
            <Button variant="ghost" onClick={onLogout}>
              <User className="mr-2 h-4 w-4" />
              Logout
            </Button>
          ) : (
            <>
              <Button variant="ghost" onClick={onLoginClick}>
                <User className="mr-2 h-4 w-4" />
                Login
              </Button>
              <Button variant="ghost" onClick={onRegisterClick}>
                Register
              </Button>
            </>
          )}

          <Button variant="ghost" onClick={onCartClick} className="relative">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Cart
            {cartItems > 0 && (
              <span className="ml-2 rounded-full bg-black px-2 py-0.5 text-xs text-white">
                {cartItems}
              </span>
            )}
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;