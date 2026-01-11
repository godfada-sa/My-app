import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart, Tag } from 'lucide-react';
import { mockGames } from '../mock';
import { toast } from '../hooks/use-toast';

const Games = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (game) => {
    setCart([...cart, game]);
    toast({
      title: "Added to Cart!",
      description: `${game.title} has been added to your cart.`,
    });
  };

  const calculateDiscount = (price, originalPrice) => {
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  };

  return (
    <section id="games" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20">
            <Tag className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-mono font-medium">BEST PRICES</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            PC Games Store
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Premium PC games at competitive prices with instant delivery
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {mockGames.map((game) => {
            const discount = calculateDiscount(game.price, game.originalPrice);
            return (
              <Card 
                key={game.id} 
                className="bg-slate-950 border-slate-800 overflow-hidden hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10 group"
              >
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden aspect-video">
                    <img 
                      src={game.image} 
                      alt={game.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {discount > 0 && (
                      <Badge className="absolute top-3 right-3 bg-orange-500 hover:bg-orange-600 text-white font-bold px-3 py-1">
                        -{discount}%
                      </Badge>
                    )}
                    <Badge className="absolute top-3 left-3 bg-slate-900/90 text-cyan-400 border-cyan-400/50">
                      {game.platform}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <h3 className="text-xl font-semibold mb-2 text-white">{game.title}</h3>
                  <Badge variant="outline" className="text-slate-400 border-slate-700">
                    {game.category}
                  </Badge>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-orange-400">${game.price}</span>
                    {game.originalPrice > game.price && (
                      <span className="text-lg text-slate-500 line-through">${game.originalPrice}</span>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button 
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/30"
                    onClick={() => addToCart(game)}
                  >
                    <ShoppingCart className="mr-2 w-4 h-4" />
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Games;