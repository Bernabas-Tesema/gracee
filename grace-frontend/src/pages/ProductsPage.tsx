import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Package } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { Product } from '../types';
import { useLanguage } from '../context/LanguageContext';

export const ProductsPage: React.FC = () => {
  const { lang } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    apiRequest<Product[]>('/products/').then(setProducts).catch(() => {});
  }, []);

  return (
    <div>
      <section className="bg-[#003E86] text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#00A8E8] mb-1.5">
            Technology Products
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold max-w-3xl">
            IT Equipment, Software &amp; Digital Products
          </h1>
        </div>
      </section>

      <section className="py-16 bg-[#F0F6FC] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="h-52 bg-[#003E86] overflow-hidden">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <Package className="w-12 h-12" />
                      </div>
                    )}
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0087CD]">
                        {product.category}
                      </span>
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#003E86]">
                        {product.availability}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#003E86]">
                      {lang === 'am' && product.name_am ? product.name_am : product.name}
                    </h2>
                    <p className="text-sm text-[#4A627D] leading-relaxed">
                      {lang === 'am' && product.description_am
                        ? product.description_am
                        : product.description}
                    </p>
                    {product.price && (
                      <p className="font-display text-lg font-extrabold text-[#003E86]">
                        {product.currency} {Number(product.price).toLocaleString()}
                      </p>
                    )}
                    {product.specs && product.specs.length > 0 && (
                      <ul className="space-y-1.5 pt-1">
                        {product.specs.map((sp) => (
                          <li key={sp} className="flex items-start gap-2 text-xs text-[#0D2444]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8E8] shrink-0 mt-0.5" />
                            <span>{sp}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    to={`/contact?category=Technology+Products&service=${encodeURIComponent(
                      product.name
                    )}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#003E86] hover:bg-[#0087CD] text-white text-sm font-semibold transition-colors"
                  >
                    <span>Inquire About Product</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
