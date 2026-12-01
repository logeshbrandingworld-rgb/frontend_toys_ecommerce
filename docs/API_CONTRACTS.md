# Proposed future API contracts (NOT implemented – proposals only)
Set `NEXT_PUBLIC_API_MODE=api` and `NEXT_PUBLIC_API_URL`. All calls go through `lib/api.js`. Base: `{API}/api`. JSON, UTF-8. Money in INR (number).

| Area | Method & path | Notes |
|---|---|---|
| Taxonomy | GET /taxonomy/ | `{categories:[{slug,name,desc,image}], ages:[{slug,label,image}], series:[{slug,name,blurb,image}]}` |
| Banners / FAQs | GET /banners/, GET /faqs/ | arrays |
| Products list + search | GET /products/?q&category&age&series&material&min&max&availability&sort&page&perPage&slugs | returns `{total, items:[card]}`; sort ∈ featured,best,price-asc,price-desc,new,name |
| Product detail | GET /products/{slug}/ | card fields + description, benefits[], howToPlay[], specs{}, safety[], care[], returnInfo, variants[{id,type,label,color,sku,price,mrp,stock,images}], images[{src,label}], video, reviews[] |
| Related | GET /products/{slug}/related/ | array of cards |
| Suggest | GET /suggest/?q= | `[{label,url,price,image}]` |
| Auth | POST /auth/register/, /auth/login/, /auth/logout/, /auth/forgot-password/, /auth/reset-password/; GET /auth/me/ | prefer HttpOnly cookie sessions; never store passwords/tokens in localStorage |
| Wishlist | GET /wishlist/, PUT/DELETE /wishlist/{productId}/ | merge guest list on login |
| Cart | GET/PUT /cart/, POST /cart/items/, PATCH/DELETE /cart/items/{key}/ | server must re-price and re-check stock |
| Coupons | POST /cart/coupon/ `{code}` | returns discount |
| Checkout | POST /checkout/ `{contact, shipping, billing, deliveryMethod, paymentMethod}` | returns order + payment-gateway session; no card data touches the frontend |
| Orders | GET /orders/, GET /orders/{id}/ | authenticated |
| Wholesale / Contact / Newsletter | POST /wholesale-enquiries/, POST /contact/, POST /newsletter/ | show "sent" only after 2xx |
Errors: `{field:["message"]}` (see `errText`). 
