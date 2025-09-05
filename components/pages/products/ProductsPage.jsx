"use client"

import EngagementRingsHeroSection from '@/components/products-components/engagement-ring-hero/EngagementRingsHeroSection'
import ProductsListing from '@/components/products-components/product-listing-with-filter/ProductsListing'
import React from 'react'

function ProductsPage() {
  return (
    <>
        <EngagementRingsHeroSection/>
        <ProductsListing/>
    </>
  )
}

export default ProductsPage