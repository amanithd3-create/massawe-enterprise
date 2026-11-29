import React,{useEffect,useMemo,useState} from "react";import{createRoot}from"react-dom/client";import{ShoppingBag,LayoutDashboard,Package,Users,ClipboardList,Percent,ChartNoAxesCombined,Settings,Store,Menu,Search,Plus,LogOut,Trash2,Edit,ArrowUpRight,ShoppingCart,Boxes,Wallet,Globe,Plug,Tag,RefreshCw,ChevronRight,X,CheckCircle,AlertCircle,Heart,Eye,EyeOff}from"lucide-react";import"./style.css";import massaweLogo from "./massawe-logo.svg";
const SUPABASE_FUNCTIONS = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`;
const MASSAWE_OWNER_ID = "faad1c31-cf44-4904-9e51-734b76b6fc08";
import { supabase } from "./supabase.js";
const API=import.meta.env.VITE_API_URL||"";
const money=n=>new Intl.NumberFormat("en-TZ",{style:"currency",currency:"TZS",maximumFractionDigits:0}).format(n||0);
const DEMO_PRODUCTS = [
{id:"showcase-watch",title:"Heritage Gold Automatic Watch",category:"Watches",description:"Gold-tone statement timepiece. Sample showcase only; confirm supplier and stock.",price:1850000,imageUrl:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-bag",title:"Signature Leather Handbag",category:"Handbags",description:"Structured everyday luxury bag. Sample showcase only; confirm supplier and stock.",price:420000,imageUrl:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-fragrance",title:"Amber Oud Eau de Parfum",category:"Fragrance",description:"Warm fragrance styling concept. Sample showcase only; confirm supplier and stock.",price:195000,imageUrl:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-shades",title:"Noir Signature Sunglasses",category:"Eyewear",description:"Bold dark-frame eyewear. Sample showcase only; confirm supplier and stock.",price:165000,imageUrl:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-jewels",title:"Golden Radiance Jewellery",category:"Jewellery",description:"Gold-tone jewellery styling concept. Sample showcase only; confirm supplier and stock.",price:285000,imageUrl:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-sneakers",title:"Urban Luxe Sneakers",category:"Footwear",description:"Contemporary everyday sneakers. Sample showcase only; confirm supplier and stock.",price:230000,imageUrl:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-fashion",title:"Modern Tailored Ensemble",category:"Fashion",description:"Sophisticated fashion styling concept. Sample showcase only; confirm supplier and stock.",price:350000,imageUrl:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-camera",title:"Classic Digital Camera",category:"Electronics",description:"Camera concept for creators and travellers. Sample showcase only; confirm supplier and stock.",price:780000,imageUrl:"https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-heels",title:"Evening Statement Heels",category:"Footwear",description:"Elegant occasion footwear. Sample showcase only; confirm supplier and stock.",price:275000,imageUrl:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-travel",title:"Executive Travel Bag",category:"Travel",description:"Versatile premium travel accessory. Sample showcase only; confirm supplier and stock.",price:390000,imageUrl:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-watch2",title:"Minimalist Steel Timepiece",category:"Watches",description:"Understated everyday watch concept. Sample showcase only; confirm supplier and stock.",price:640000,imageUrl:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-home",title:"Premium Home Fragrance",category:"Home & Living",description:"Decorative home fragrance concept. Sample showcase only; confirm supplier and stock.",price:125000,imageUrl:"https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-laptop",title:"Aurex Pro Creator Laptop",category:"Electronics",description:"High-performance laptop styling concept for work and creative projects. Sample showcase only; confirm supplier, stock and final price before selling.",price:2450000,imageUrl:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-headphones",title:"Studio Gold Wireless Headphones",category:"Electronics",description:"Premium wireless listening concept with a refined finish. Sample showcase only; confirm supplier, stock and final price before selling.",price:320000,imageUrl:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-earbuds",title:"Sonic Air Wireless Earbuds",category:"Electronics",description:"Compact wireless audio accessory showcase. Sample showcase only; confirm supplier, stock and final price before selling.",price:185000,imageUrl:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-speaker",title:"Signature Bluetooth Speaker",category:"Electronics",description:"Portable speaker concept for home and travel. Sample showcase only; confirm supplier, stock and final price before selling.",price:265000,imageUrl:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-tablet",title:"Aurex Slim Tablet",category:"Electronics",description:"Slim tablet showcase for browsing, reading and work. Sample showcase only; confirm supplier, stock and final price before selling.",price:890000,imageUrl:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-camera2",title:"Creator Mirrorless Camera",category:"Electronics",description:"Camera showcase for creators and photography enthusiasts. Sample showcase only; confirm supplier, stock and final price before selling.",price:1650000,imageUrl:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-ring",title:"Golden Aura Ring",category:"Jewellery",description:"Gold-tone ring styling concept. Confirm material and supplier before sale. Sample showcase only; confirm supplier, stock and final price before selling.",price:145000,imageUrl:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-necklace",title:"Golden Heritage Necklace",category:"Jewellery",description:"Elegant necklace showcase concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:210000,imageUrl:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-bracelet",title:"Classic Gold Bracelet",category:"Jewellery",description:"Minimal bracelet styling concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:175000,imageUrl:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-wallet",title:"Executive Leather Wallet",category:"Fashion",description:"Compact wallet concept with a refined silhouette. Sample showcase only; confirm supplier, stock and final price before selling.",price:95000,imageUrl:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-belt",title:"Signature Leather Belt",category:"Fashion",description:"Classic belt showcase. Verify leather and sizing with supplier. Sample showcase only; confirm supplier, stock and final price before selling.",price:110000,imageUrl:"https://images.unsplash.com/photo-1624222247344-550fb8c7c7f8?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-sneakers2",title:"Monochrome Street Sneakers",category:"Footwear",description:"Everyday sneaker styling concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:195000,imageUrl:"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-heels2",title:"Midnight Evening Heels",category:"Footwear",description:"Evening footwear showcase concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:245000,imageUrl:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-sunglasses2",title:"Aviator Gold Sunglasses",category:"Eyewear",description:"Aviator-style eyewear showcase. Sample showcase only; confirm supplier, stock and final price before selling.",price:135000,imageUrl:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-perfume2",title:"Velvet Rose Eau de Parfum",category:"Fragrance",description:"Floral fragrance showcase concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:220000,imageUrl:"https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-perfume3",title:"Oud Noir Signature Scent",category:"Fragrance",description:"Woody fragrance showcase concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:285000,imageUrl:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-lamp",title:"Modern Ambient Table Lamp",category:"Home & Living",description:"Decorative lighting concept for modern interiors. Sample showcase only; confirm supplier, stock and final price before selling.",price:185000,imageUrl:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-chair",title:"Contemporary Accent Chair",category:"Home & Living",description:"Modern furniture showcase concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:780000,imageUrl:"https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-coffee",title:"Barista Coffee Machine",category:"Home & Kitchen",description:"Coffee machine showcase for home brewing. Sample showcase only; confirm supplier, stock and final price before selling.",price:560000,imageUrl:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-backpack",title:"Urban Executive Backpack",category:"Travel",description:"Everyday travel and work backpack concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:240000,imageUrl:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-suitcase",title:"Premium Cabin Suitcase",category:"Travel",description:"Cabin luggage showcase concept. Sample showcase only; confirm supplier, stock and final price before selling.",price:420000,imageUrl:"https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"showcase-gaming",title:"Pro Wireless Gaming Controller",category:"Gaming",description:"Wireless gaming accessory showcase. Sample showcase only; confirm supplier, stock and final price before selling.",price:165000,imageUrl:"https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=900&q=85",active:true,demo:true},
{id:"alibaba-alibaba-classic-quartz-watches",title:"Alibaba Classic Quartz Watches",category:"Watches",description:"Men's and women's stainless-steel quartz watches. Ask Alibaba suppliers for verified specifications, MOQ and shipping to Tanzania. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Classic%20Quartz%20Watches"},
{id:"alibaba-alibaba-leather-handbags",title:"Alibaba Leather Handbags",category:"Handbags",description:"Leather and fashion handbags in multiple styles. Confirm material, dimensions, MOQ and sample quality with the supplier. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Leather%20Handbags"},
{id:"alibaba-alibaba-sterling-silver-jewellery",title:"Alibaba Sterling Silver Jewellery",category:"Jewellery",description:"Silver necklaces, rings, earrings and bracelets. Verify metal purity and certificates before ordering. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Sterling%20Silver%20Jewellery"},
{id:"alibaba-alibaba-fashion-sunglasses",title:"Alibaba Fashion Sunglasses",category:"Eyewear",description:"Fashion sunglasses and UV-protection styles. Request UV400 test evidence and product samples. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Fashion%20Sunglasses"},
{id:"alibaba-alibaba-casual-sneakers",title:"Alibaba Casual Sneakers",category:"Footwear",description:"Casual and sports sneakers in assorted sizes. Confirm size charts, materials and minimum order quantity. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Casual%20Sneakers"},
{id:"alibaba-alibaba-evening-shoes",title:"Alibaba Evening Shoes",category:"Footwear",description:"Women's occasion shoes and heels. Check sizing, heel height, material and return terms. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Evening%20Shoes"},
{id:"alibaba-alibaba-men-s-fashion",title:"Alibaba Men's Fashion",category:"Fashion",description:"Men's shirts, trousers and coordinated outfits. Confirm fabric composition, sizing and available colours. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Men's%20Fashion"},
{id:"alibaba-alibaba-women-s-fashion",title:"Alibaba Women's Fashion",category:"Fashion",description:"Women's dresses and modern clothing styles. Ask for current catalogue, size chart and sample pricing. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Women's%20Fashion"},
{id:"alibaba-alibaba-wireless-headphones",title:"Alibaba Wireless Headphones",category:"Electronics",description:"Wireless headphones for everyday listening. Verify battery capacity, Bluetooth version, safety documents and warranty. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Wireless%20Headphones"},
{id:"alibaba-alibaba-wireless-earbuds",title:"Alibaba Wireless Earbuds",category:"Electronics",description:"Compact wireless earbuds and charging cases. Request battery test information and compatibility details. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Wireless%20Earbuds"},
{id:"alibaba-alibaba-bluetooth-speakers",title:"Alibaba Bluetooth Speakers",category:"Electronics",description:"Portable Bluetooth speakers for home and travel. Confirm output power, battery life and certifications. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Bluetooth%20Speakers"},
{id:"alibaba-alibaba-smart-watches",title:"Alibaba Smart Watches",category:"Electronics",description:"Smart watches and fitness bands. Check supported phone systems, sensor accuracy and app support. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Smart%20Watches"},
{id:"alibaba-alibaba-mobile-phone-accessories",title:"Alibaba Mobile Phone Accessories",category:"Electronics",description:"Phone cases, chargers, cables and stands. Confirm device compatibility and electrical safety approvals. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Mobile%20Phone%20Accessories"},
{id:"alibaba-alibaba-laptop-bags",title:"Alibaba Laptop Bags",category:"Travel",description:"Laptop backpacks and business bags. Confirm laptop size fit, fabric and stitching quality. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Laptop%20Bags"},
{id:"alibaba-alibaba-travel-suitcases",title:"Alibaba Travel Suitcases",category:"Travel",description:"Cabin and checked luggage in assorted sizes. Verify dimensions, wheel quality and airline compliance. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Travel%20Suitcases"},
{id:"alibaba-alibaba-home-lighting",title:"Alibaba Home Lighting",category:"Home & Living",description:"Decorative table lamps and modern lighting. Confirm voltage, plug type and electrical certification. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Home%20Lighting"},
{id:"alibaba-alibaba-home-d-cor",title:"Alibaba Home Décor",category:"Home & Living",description:"Decorative home accessories and contemporary interior pieces. Ask for dimensions, packaging and breakage policy. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Home%20D%C3%A9cor"},
{id:"alibaba-alibaba-kitchen-appliances",title:"Alibaba Kitchen Appliances",category:"Home & Kitchen",description:"Small kitchen appliances for home use. Verify voltage, plug type, warranty and safety certification. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Kitchen%20Appliances"},
{id:"alibaba-alibaba-perfume-bottles-fragrance-accessories",title:"Alibaba Perfume Bottles & Fragrance Accessories",category:"Beauty",description:"Fragrance bottles, atomisers and accessories. Check liquid shipping restrictions and compliance before sourcing perfume itself. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Perfume%20Bottles%20%26%20Fragrance%20Accessories"},
{id:"alibaba-alibaba-fitness-accessories",title:"Alibaba Fitness Accessories",category:"Sports & Fitness",description:"Fitness accessories and training equipment. Confirm materials, dimensions and product safety requirements. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Fitness%20Accessories"},
{id:"alibaba-alibaba-baby-kids-essentials",title:"Alibaba Baby & Kids Essentials",category:"Kids & Family",description:"Everyday baby and children’s accessories. Check age grading, material safety and applicable certifications. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Baby%20%26%20Kids%20Essentials"},
{id:"alibaba-alibaba-office-desk-accessories",title:"Alibaba Office & Desk Accessories",category:"Office",description:"Desk organisers, stationery and work accessories. Confirm pack sizes and print/customisation options. Alibaba supplier discovery only — listing, price, stock and shipping must be confirmed directly before accepting orders.",price:0,imageUrl:"https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85",active:true,demo:true,quoteOnly:true,alibabaSource:"https://www.alibaba.com/trade/search?SearchText=Office%20%26%20Desk%20Accessories"}
];
function App(){const[token,setToken]=useState(localStorage.getItem("me_token")||"");const[user,setUser]=useState(JSON.parse(localStorage.getItem("me_user")||"null"));const[page,setPage]=useState("Overview");const[mobile,setMobile]=useState(false);const[products,setProducts]=useState(DEMO_PRODUCTS);const[orders,setOrders]=useState([]);const[dashboard,setDashboard]=useState({});const[customers,setCustomers]=useState([]);const[discounts,setDiscounts]=useState([]);const[businesses,setBusinesses]=useState([]);const[commissions,setCommissions]=useState([]);const[connections,setConnections]=useState([]);const[connectionBusinessId,setConnectionBusinessId]=useState("");const[businessForm,setBusinessForm]=useState({name:"",category:"",description:"",email:"",phone:"",location:"",website:""});const[cart,setCart]=useState(JSON.parse(localStorage.getItem("me_cart")||"[]"));const[marketRegion,setMarketRegion]=useState(localStorage.getItem("me_market_region")||"Global / not selected");const[savedProducts,setSavedProducts]=useState(JSON.parse(localStorage.getItem("me_saved_products")||"[]"));const[showSaved,setShowSaved]=useState(false);const[query,setQuery]=useState("");const[categoryFilter,setCategoryFilter]=useState("All");const[modal,setModal]=useState("");const[editing,setEditing]=useState(null);const[busy,setBusy]=useState(false);const[notice,setNotice]=useState("");const[authMode,setAuthMode]=useState("login");const[showPassword,setShowPassword]=useState(false);const[showAuth,setShowAuth]=useState(false);const[authForm,setAuthForm]=useState({name:"",email:"",password:""});const[checkout,setCheckout]=useState({customerName:"",email:"",phone:"",address:"",city:"Moshi",country:"Tanzania"});const[form,setForm]=useState({});const[assistantOpen,setAssistantOpen]=useState(false);const[assistantInput,setAssistantInput]=useState("");const[assistantMessages,setAssistantMessages]=useState([{role:"assistant",text:"Hi! I’m MASSAWE AI Guide. I can show you how to create an account, list products, register a business and understand payments. Ask me a question or choose a topic below."}]);const[voiceListening,setVoiceListening]=useState(false);const[jarvisOpen,setJarvisOpen]=useState(false);const[jarvisInput,setJarvisInput]=useState("");const[jarvisMessages,setJarvisMessages]=useState([{role:"assistant",text:"Hello. I’m MASSAWE JARVIS, your private business assistant. Ask me in the language you prefer."}]);const[jarvisVoiceListening,setJarvisVoiceListening]=useState(false);
const headers=()=>({"Content-Type":"application/json",...(token?{Authorization:`Bearer ${token}`}:{})});
async function api(path,options={}){const r=await fetch(API+"/api"+path,{...options,headers:{...headers(),...(options.headers||{})}});const d=r.status===204?{}:await r.json();if(!r.ok)throw Error(d.error||"Request failed");return d}
function flash(s){setNotice(s);setTimeout(()=>setNotice(""),3500)}
async function load() {
  try {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const liveProducts=(data || []).map(p => ({...p,price:p.price_tzs,stock:p.inventory_quantity,active:p.status==="active",category:p.category||p.product_type||"",imageUrl:p.image_url||""}));
    setProducts([...liveProducts, ...DEMO_PRODUCTS.filter(demo=>!liveProducts.some(live=>live.id===demo.id))]);

    if (token) {
      try {
        const {data: businessRows,error: businessError}=await supabase.from("businesses").select("*").order("created_at",{ascending:false});
        if(businessError) throw businessError;
        setBusinesses(businessRows||[]);
        const {data: connectionRows,error: connectionError}=await supabase.from("business_connections").select("*").order("created_at",{ascending:false});
        if(connectionError) throw connectionError;
        setConnections(connectionRows||[]);
        const {data: commissionRows,error: commissionError}=await supabase.from("order_commissions").select("*, businesses(name)").order("created_at",{ascending:false});
        if(!commissionError) setCommissions(commissionRows||[]);
        const [o,d,c,ds] = await Promise.all([
          api("/orders"),
          api("/admin/dashboard"),
          api("/admin/customers"),
          api("/admin/discounts")
        ]);

        setOrders(o.orders || []);
        setDashboard(d || {});
        setCustomers(c.customers || []);
        setDiscounts(ds.discounts || []);
      } catch (error) {
        console.warn("Other dashboard services:", error.message);
      }
    }
  } catch (error) {
    console.warn("Product catalogue unavailable; showing showcase items:", error.message);
    setProducts(DEMO_PRODUCTS);
  }
}
               
useEffect(()=>{load()},[token]);

// Keep the signed-in state in sync with Supabase's persistent session.
useEffect(()=>{
  const {data:{subscription}}=supabase.auth.onAuthStateChange((event,session)=>{
    if(session){
      setToken(session.access_token);
      setUser(previous=>{
        const next={
          id:session.user.id,
          email:session.user.email,
          name:session.user.user_metadata?.name || previous?.name || "Customer",
          // This only controls whether the owner UI is shown. The JARVIS
          // Edge Function independently verifies this user's database role.
          role:session.user.id===MASSAWE_OWNER_ID ? "owner" : "customer"
        };
        localStorage.setItem("me_token",session.access_token);
        localStorage.setItem("me_user",JSON.stringify(next));
        return next;
      });
    }else if(event==="SIGNED_OUT"){
      setToken("");
      setUser(null);
      localStorage.removeItem("me_token");
      localStorage.removeItem("me_user");
    }
  });
  return ()=>subscription.unsubscribe();
},[]);
async function askMassaweAI(e){
  e.preventDefault();
  const q=assistantInput.trim();
  if(!q||busy)return;
  setAssistantInput("");
  setAssistantMessages(m=>[...m,{role:"user",text:q},{role:"assistant",text:"Thinking…"}]);
  try{
    const history=assistantMessages.slice(-6).map(m=>({role:m.role,text:m.text}));
    const {data,error}=await supabase.functions.invoke("massawe-ai",{body:{message:q,history}});
    if(error)throw error;
    if(data?.error)throw new Error(data.error);
    setAssistantMessages(m=>[...m.slice(0,-1),{role:"assistant",text:data.answer||"I couldn’t answer that just now. Please try again."}]);
  }catch(error){
    setAssistantMessages(m=>[...m.slice(0,-1),{role:"assistant",text:error.message||"MASSAWE AI is temporarily unavailable. Please try again."}]);
  }
}
function startMassaweVoice(){
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){setAssistantMessages(m=>[...m,{role:"assistant",text:"Voice input is not supported by this browser. Please use Chrome on Android or type your question."}]);return;}
  try{
    const recognition=new SpeechRecognition();
    recognition.lang=navigator.language||"en-US";
    recognition.interimResults=false;
    recognition.maxAlternatives=1;
    recognition.onstart=()=>setVoiceListening(true);
    recognition.onresult=e=>setAssistantInput(e.results?.[0]?.[0]?.transcript||"");
    recognition.onerror=()=>setAssistantMessages(m=>[...m,{role:"assistant",text:"I could not hear that clearly. Please check microphone permission and try again."}]);
    recognition.onend=()=>setVoiceListening(false);
    recognition.start();
  }catch(error){setVoiceListening(false);setAssistantMessages(m=>[...m,{role:"assistant",text:"Microphone could not start. Please allow microphone access and try again."}]);}
}
function speakMassaweAI(text){
  if(!("speechSynthesis" in window)){setAssistantMessages(m=>[...m,{role:"assistant",text:"Voice playback is not supported by this browser."}]);return;}
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang=navigator.language||"en-US";
  utterance.rate=1;
  window.speechSynthesis.speak(utterance);
}
function startJarvisVoice(){
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){setJarvisMessages(m=>[...m,{role:"assistant",text:"Voice input is not supported by this browser. Please use Chrome or type your question."}]);return;}
  try{
    const recognition=new SpeechRecognition();
    recognition.lang=navigator.language||"en-US";
    recognition.interimResults=false;
    recognition.maxAlternatives=1;
    recognition.onstart=()=>setJarvisVoiceListening(true);
    recognition.onresult=e=>setJarvisInput(e.results?.[0]?.[0]?.transcript||"");
    recognition.onerror=()=>setJarvisMessages(m=>[...m,{role:"assistant",text:"I could not hear that clearly. Check microphone permission and try again."}]);
    recognition.onend=()=>setJarvisVoiceListening(false);
    recognition.start();
  }catch(error){setJarvisVoiceListening(false);setJarvisMessages(m=>[...m,{role:"assistant",text:"Microphone could not start. Please allow microphone access."}]);}
}
function speakJarvis(text){
  if(!("speechSynthesis" in window)){setJarvisMessages(m=>[...m,{role:"assistant",text:"Voice playback is not supported by this browser."}]);return;}
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang=navigator.language||"en-US";
  utterance.rate=1;
  window.speechSynthesis.speak(utterance);
}
async function askJarvis(e){
  e.preventDefault();
  const q=jarvisInput.trim();
  if(!q||busy)return;
  if(user?.id!==MASSAWE_OWNER_ID||user?.role!=="owner"){
    setJarvisMessages(m=>[...m,{role:"assistant",text:"MASSAWE JARVIS is private to the business owner."}]);
    return;
  }
  setJarvisInput("");
  setJarvisMessages(m=>[...m,{role:"user",text:q},{role:"assistant",text:"Thinking…"}]);
  try{
    const history=jarvisMessages.slice(-8).map(m=>({role:m.role,text:m.text}));
    const {data,error}=await supabase.functions.invoke("massawe-jarvis",{body:{message:q,history}});
    if(error)throw error;
    if(data?.error)throw new Error(data.error);
    setJarvisMessages(m=>[...m.slice(0,-1),{role:"assistant",text:data.answer||"I couldn't answer just now. Please try again."}]);
  }catch(error){
    setJarvisMessages(m=>[...m.slice(0,-1),{role:"assistant",text:error.message||"MASSAWE JARVIS is temporarily unavailable."}]);
  }
}
async function logout(){const {error}=await supabase.auth.signOut();if(error){flash(error.message);return;}setToken("");setUser(null);localStorage.removeItem("me_token");localStorage.removeItem("me_user");setPage("Overview");flash("You have signed out.")}
async function submitAuth(e){
  e.preventDefault();
  setBusy(true);

  try {
    if(authMode==="register"){
      const {data,error}=await supabase.auth.signUp({
        email:authForm.email,
        password:authForm.password,
        options:{
          data:{name:authForm.name}
        }
      });

      if(error) throw error;

      if(!data.session){
        flash("Account created! Check your email to verify it.");
        setAuthMode("login");
        return;
      }
    } else {
      const {error}=await supabase.auth.signInWithPassword({
        email:authForm.email,
        password:authForm.password
      });

      if(error) throw error;
    }

    const {data:{session}}=await supabase.auth.getSession();

    if(session){
      setToken(session.access_token);
      setUser({
        id:session.user.id,
        email:session.user.email,
        name:session.user.user_metadata?.name || "Customer",
        role:(await supabase.from("profiles").select("role").eq("id",session.user.id).maybeSingle()).data?.role || "customer"
      });
      flash("Welcome to Massawe Enterprise!");
    }

  } catch(error){
    flash(error.message);
  } finally {
    setBusy(false);
  }
        }
function toggleSaved(id){const next=savedProducts.includes(id)?savedProducts.filter(x=>x!==id):[...savedProducts,id];setSavedProducts(next);localStorage.setItem("me_saved_products",JSON.stringify(next));flash(savedProducts.includes(id)?"Removed from saved items":"Saved for later")}
function addCart(p){const next=[...cart];const found=next.find(x=>x.productId===p.id);if(found)found.quantity++;else next.push({productId:p.id,title:p.title,price:p.price,quantity:1});setCart(next);localStorage.setItem("me_cart",JSON.stringify(next));flash("Added to cart")}
async function placeOrder(e){e.preventDefault();setBusy(true);try{const d=await api("/orders",{method:"POST",body:JSON.stringify({...checkout,items:cart.map(x=>({productId:x.productId,quantity:x.quantity}))})});flash(d.error||"Order saved. Payment is not configured yet.");if(d.orderNumber)flash(`Order ${d.orderNumber} saved. ${d.error||"Awaiting payment setup."}`);setCart([]);localStorage.removeItem("me_cart");setModal("");load()}catch(e){flash(e.message)}finally{setBusy(false)}}
function openProduct(p=null){setEditing(p);setForm(p?{...p}:{title:"",slug:"",description:"",sku:"",price:0,stock:0,active:true,imageUrl:"",category:"",business_id:""});setModal("product")}
async function saveProduct(e) {
  e.preventDefault();
  setBusy(true);

  try {
    const payload = {
      title: form.title,
      slug: form.slug || form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-"),
      business_id: form.business_id || null,
      description: form.description || null,
      sku: form.sku || null,
      product_type: form.category || null,
      category: form.category || null,
      image_url: form.imageUrl || null,
      price_tzs: Number(form.price),
      inventory_quantity: Number(form.stock),
      status: form.active ? "active" : "draft"
    };

    const result = editing
      ? await supabase
          .from("products")
          .update(payload)
          .eq("id", editing.id)
          .select()
      : await supabase
          .from("products")
          .insert(payload)
          .select();

    if (result.error) throw result.error;

    flash("Product saved successfully!");
    setModal("");
    setEditing(null);
    await load();

  } catch (error) {
    flash(error.message);
  } finally {
    setBusy(false);
  }
}
async function deleteProduct(id) {
  if (!confirm("Delete this product?")) return;

  try {
    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) throw error;

    flash("Product deleted successfully!");
    await load();

  } catch (error) {
    flash(error.message);
  }
}
async function updateOrder(id,status){try{await api("/orders/"+id+"/status",{method:"PATCH",body:JSON.stringify({status})});flash("Order updated");load()}catch(e){flash(e.message)}}
async function createDiscount(e){e.preventDefault();try{await api("/admin/discounts",{method:"POST",body:JSON.stringify({code:form.code,percentOff:Number(form.percentOff)})});flash("Discount created");setModal("");load()}catch(e){flash(e.message)}}
async function registerBusiness(e){e.preventDefault();setBusy(true);try{const {error}=await supabase.from("businesses").insert({...businessForm,owner_id:user.id,status:"pending"});if(error)throw error;setBusinessForm({name:"",category:"",description:"",email:"",phone:"",location:"",website:""});flash("Business submitted for approval.");await load()}catch(error){flash(error.message)}finally{setBusy(false)}}
async function setBusinessStatus(id,status){try{const {error}=await supabase.from("businesses").update({status,updated_at:new Date().toISOString()}).eq("id",id);if(error)throw error;flash("Business status updated.");await load()}catch(error){flash(error.message)}}
async function sendBusinessConnection(targetId){const own=businesses.find(b=>b.id===(connectionBusinessId||businesses.find(x=>x.owner_id===user?.id&&x.status==="approved")?.id)&&b.owner_id===user?.id&&b.status==="approved");if(!own){flash("You need an approved business profile before sending partnership requests.");setPage("My Business");return;}try{const {error}=await supabase.from("business_connections").insert({requester_business_id:own.id,target_business_id:targetId,message:"Hello, I would like to connect with your business on Massawe Enterprise."});if(error)throw error;flash("Partnership request sent.");await load()}catch(error){flash(error.message)}}
async function respondBusinessConnection(id,status){try{const {error}=await supabase.from("business_connections").update({status,updated_at:new Date().toISOString()}).eq("id",id);if(error)throw error;flash(status==="accepted"?"Partnership accepted.":"Request declined.");await load()}catch(error){flash(error.message)}}
const nav=[["Overview",LayoutDashboard],["Intelligence",ChartNoAxesCombined],["Businesses",Store],["My Business",Users],["Connections",Globe],["Orders",ClipboardList],["Products",Package],["Customers",Users],["Discounts",Percent],["Analytics",ChartNoAxesCombined],["Marketing",Globe],["Markets",Store],["Finance",Wallet],["Apps",Plug],["Online Store",ShoppingBag],["Point of Sale",Boxes],["Settings",Settings]];
const categories=[...new Set(products.filter(p=>p.active).map(p=>p.category).filter(Boolean))];
const filtered=products.filter(p=>(p.title+" "+(p.sku||"")+" "+(p.category||"")).toLowerCase().includes(query.toLowerCase())&&(categoryFilter==="All"||p.category===categoryFilter));
if(!token)return <div className="marketplace">
<header className="market-header"><div className="market-brand"><img className="massawe-brand-logo" src={massaweLogo} alt="MASSAWE ENTERPRISE — Global Marketplace"/></div><div className="market-actions"><button className="outline market-cart" onClick={()=>document.getElementById("market-products")?.scrollIntoView({behavior:"smooth"})}><ShoppingCart size={15}/> Cart ({cart.reduce((n,x)=>n+x.quantity,0)})</button><button className="outline" onClick={()=>{setAuthMode("login");setShowAuth(true)}}>Log in</button><button className="primary" onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Join Massawe</button></div></header>
<section className="market-region-bar" aria-label="Market preference">
<div><span className="market-region-globe">🌍</span><div><b>Shop from anywhere</b><small>Choose a preferred market to help us tailor future availability information.</small></div></div>
<label htmlFor="me-market-region">Your market
<select id="me-market-region" value={marketRegion} onChange={e=>{setMarketRegion(e.target.value);localStorage.setItem("me_market_region",e.target.value)}}>
<option>Global / not selected</option><option>United States</option><option>Canada</option><option>United Kingdom</option><option>European Union</option><option>Other Europe</option><option>Tanzania</option><option>Kenya</option><option>Uganda</option><option>Rwanda</option><option>South Africa</option><option>Nigeria</option><option>Ghana</option><option>United Arab Emirates</option><option>Saudi Arabia</option><option>India</option><option>China</option><option>Japan</option><option>Singapore</option><option>Australia</option><option>New Zealand</option><option>Other / worldwide</option>
</select></label>
</section>
<section className="market-hero"><div className="hero-copy"><span className="hero-kicker">A MARKETPLACE WITH A GLOBAL OUTLOOK</span><h1>Discover the art of exceptional living.</h1><p>Discover products, independent brands and emerging businesses in one modern marketplace designed to connect buyers and sellers across markets.</p><div className="hero-buttons"><button className="primary" onClick={()=>document.getElementById("market-products")?.scrollIntoView({behavior:"smooth"})}>Explore products <ArrowUpRight size={16}/></button><button className="outline" onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Start selling</button></div><div className="hero-trust"><span>✓ Independent brands</span><span>✓ Easy discovery</span><span>✓ Growing marketplace</span></div></div><div className="hero-art"><div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div><div className="hero-shopping"><ShoppingBag size={68}/></div><div className="hero-float float-top">✨ Discover something new</div><div className="hero-float float-bottom">🌿 Discover independent brands</div></div></section>
<section className="money-growth" aria-label="Business growth inspiration"><div className="growth-copy"><span className="growth-kicker">GROW TOGETHER ON MASSAWE</span><h2>Small steps today. <em>Bigger possibilities</em> tomorrow.</h2><p>Meet customers, connect with other businesses and keep track of the progress you make—one order at a time.</p><div className="growth-people"><span className="growth-avatar">👩🏽‍💼</span><span className="growth-avatar">👨🏿‍💻</span><span className="growth-avatar">👩🏾‍🍳</span><span className="growth-people-text"><b>Built for people with big ideas</b><small>Shoppers, sellers and growing businesses</small></span></div><button className="growth-button" onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Start growing your business <ArrowUpRight size={16}/></button></div><div className="growth-visual"><div className="growth-visual-top"><span>YOUR BUSINESS JOURNEY</span><span className="growth-live-dot">● START HERE</span></div><div className="growth-chart-title"><b>Progress, step by step</b><small>Illustrative growth journey</small></div><div className="growth-chart"><div className="growth-chart-grid"><i></i><i></i><i></i></div><svg viewBox="0 0 440 180" role="img" aria-label="Illustration of a rising business growth line"><defs><linearGradient id="growthFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#8e6bff" stopOpacity=".32"/><stop offset="100%" stopColor="#8e6bff" stopOpacity="0"/></linearGradient></defs><path d="M8 155 C65 148 72 122 125 130 S190 102 230 105 S292 62 330 74 S385 28 432 15 L432 180 L8 180Z" fill="url(#growthFill)"/><path d="M8 155 C65 148 72 122 125 130 S190 102 230 105 S292 62 330 74 S385 28 432 15" fill="none" stroke="#7654df" strokeWidth="5" strokeLinecap="round"/><circle cx="432" cy="15" r="7" fill="#f5a83c" stroke="white" strokeWidth="4"/></svg><div className="growth-coins" aria-hidden="true"><span>🪙</span><span>💰</span><span>✨</span></div></div><div className="growth-steps"><span><b>01</b><small>List products</small></span><span><b>02</b><small>Meet customers</small></span><span><b>03</b><small>Grow your reach</small></span></div><div className="growth-note">🌱 Every successful business starts with a first step. This graphic is illustrative, not a promise of earnings.</div></div></section><section className="market-promo"><div><span className="promo-tag">BUSINESS PROMOTION</span><h2>Put your business in front of more customers.</h2><p>Create your seller profile and showcase your products on Massawe Enterprise.</p></div><button className="primary" onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Promote my business <ArrowUpRight size={16}/></button></section>
<section className="market-benefits"><div><span>🔎</span><b>Discover with ease</b><small>Search products and explore categories</small></div><div><span>🤝</span><b>Discover independent sellers</b><small>Explore brands and sellers across markets</small></div><div><span>📈</span><b>Grow your reach</b><small>Give your business a digital shopfront</small></div></section>
<section className="market-global-info" aria-label="International marketplace information">
<div className="market-global-heading"><span>ONE MARKETPLACE, MANY MARKETS</span><h2>Built for a world of buyers and sellers.</h2><p>Explore the marketplace from your region. Product availability, delivery destinations, taxes, duties and payment methods are confirmed at checkout or with the seller as services become available.</p></div>
<div className="market-global-grid">
<article><b>🌐 International discovery</b><small>Browse products and discover independent businesses beyond your local market.</small></article>
<article><b>🤝 Seller opportunities</b><small>Businesses can create a profile and introduce their products to a wider audience.</small></article>
<article><b>📦 Delivery transparency</b><small>Shipping availability, delivery estimates and import charges must be confirmed for each destination.</small></article>
</div>
</section>
<section className="success-stage"><div className="success-stage-copy"><span className="success-eyebrow">BIG IDEAS START SOMEWHERE</span><h2>Your next chapter could be your biggest one.</h2><p>Turn the products you make, sell or love into new opportunities. Build your brand, meet customers and grow at your own pace.</p><button className="success-cta" onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Start your success story <ArrowUpRight size={16}/></button></div><div className="success-stage-art"><div className="success-sun"></div><div className="success-card success-card-one">💡 <b>Big ideas</b><small>Start with one product</small></div><div className="success-card success-card-two">🚀 <b>More reach</b><small>Meet new customers</small></div><div className="success-card success-card-three">🌟 <b>New possibilities</b><small>Grow step by step</small></div></div></section>
<section className="color-campaigns"><div className="campaign-heading"><span>EXPLORE WHAT'S POSSIBLE</span><h2>More than a shop. A place to grow.</h2><p>Discover opportunities for shoppers, creators and ambitious businesses.</p></div><div className="campaign-grid"><article className="campaign-card campaign-purple"><span className="campaign-icon">🛍️</span><small>FOR SHOPPERS</small><h3>Find your next favourite.</h3><p>Explore products and discover businesses worth knowing.</p><button onClick={()=>document.getElementById("market-products")?.scrollIntoView({behavior:"smooth"})}>Explore marketplace <ArrowUpRight size={15}/></button></article><article className="campaign-card campaign-orange"><span className="campaign-icon">🎨</span><small>FOR ENTREPRENEURS</small><h3>Give your idea a storefront.</h3><p>Showcase your products and introduce your brand to new people.</p><button onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Create your business <ArrowUpRight size={15}/></button></article><article className="campaign-card campaign-blue"><span className="campaign-icon">🤝</span><small>FOR BUSINESS NETWORKS</small><h3>Connections create opportunity.</h3><p>Meet other businesses and build valuable relationships.</p><button onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Join the community <ArrowUpRight size={15}/></button></article></div></section>
<section className="market-products" id="market-products"><div className="market-section-head"><div><span className="hero-kicker">THE LUXURY COLLECTION</span><h2>Shop the collection</h2></div><div className="market-search"><Search/><input placeholder="Search products, brands or categories..." value={query} onChange={e=>setQuery(e.target.value)}/></div></div><div className="market-tools"><div className="category-chips"><button className={categoryFilter==="All"?"active":""} onClick={()=>setCategoryFilter("All")}>All products</button>{categories.map(c=><button key={c} className={categoryFilter===c?"active":""} onClick={()=>setCategoryFilter(c)}>{c}</button>)}</div><button className={`saved-toggle ${showSaved?"active":""}`} onClick={()=>setShowSaved(!showSaved)}><Heart size={14}/> {showSaved?"Show all products":`Saved items (${savedProducts.length})`}</button></div>{cart.length>0&&<div className="cart-summary"><div><b><ShoppingCart size={16}/> Your cart</b><small>{cart.reduce((n,x)=>n+x.quantity,0)} item(s) saved in this browser</small></div><strong>{money(cart.reduce((n,x)=>n+x.price*x.quantity,0))}</strong><button className="outline" onClick={()=>{setCart([]);localStorage.removeItem("me_cart");flash("Cart cleared")}}>Clear cart</button></div>}<div className="market-grid">{filtered.filter(p=>p.active&&(!showSaved||savedProducts.includes(p.id))).map(p=><article className="market-product" key={p.id}><div className="market-product-image">{p.imageUrl?<img src={p.imageUrl} alt={p.title}/>:<Package size={42}/>}<button className={`save-product ${savedProducts.includes(p.id)?"saved":""}`} aria-label="Save product" onClick={()=>toggleSaved(p.id)}><Heart size={17} fill={savedProducts.includes(p.id)?"currentColor":"none"}/></button></div><div className="market-product-info"><small>{p.category||"Marketplace product"}</small><h3>{p.title}</h3><p>{p.description||"Contact the seller to learn more."}</p><div>{p.quoteOnly?<b>Request supplier quote</b>:<b>{money(p.price)}</b>}{p.alibabaSource?<button className="primary" onClick={()=>window.open(p.alibabaSource,"_blank","noopener,noreferrer")}>View Alibaba suppliers <ArrowUpRight size={14}/></button>:p.demo?<button className="primary" onClick={()=>flash("Showcase item only — confirm supplier, stock and final price before selling.")}>Enquire <ArrowUpRight size={14}/></button>:<button className="primary" onClick={()=>addCart(p)}><ShoppingCart size={14}/> Add to cart</button>}</div></div></article>)}</div>{!filtered.filter(p=>p.active).length&&<div className="market-empty"><div className="empty-market-icon"><Search size={28}/></div><h3>{showSaved?"No saved products yet":products.some(p=>p.active)?"No matching products":"Be among the first to discover local products"}</h3><p>{products.some(p=>p.active)?"Try another search or category.":"Businesses can create a free profile and add their real products. New listings will appear here automatically."}</p><button className="primary" onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Open a seller account <ArrowUpRight size={15}/></button></div>}</section>
<section className="payment-preview" aria-label="Payment methods"><div className="payment-preview-head"><span>FLEXIBLE CHECKOUT OPTIONS</span><h2>Pay your way</h2><p>We are preparing secure payment options for customers and sellers across supported markets. Available methods and currencies will depend on payment-provider coverage and local requirements.</p></div><div className="payment-method-grid"><article><span>📱</span><b>Mobile money</b><small>M-Pesa · Airtel Money · Mixx by Yas</small><em>Integration pending</em></article><article><span>💳</span><b>Cards</b><small>Visa · Mastercard</small><em>Integration pending</em></article><article><span>🏦</span><b>Bank transfer</b><small>Supported bank payment options</small><em>Integration pending</em></article><article><span>₿</span><b>Crypto payments</b><small>Bitcoin (BTC) · USDT · USDC, subject to provider support</small><em>Compliance and provider checks pending</em></article></div><div className="crypto-settlement"><b>For sellers: choose how you want to receive funds</b><div><span>₿ Receive supported crypto directly</span><span>🇹🇿 Convert eligible crypto payments to TZS</span></div><small>Both settlement options are planned. Availability depends on an approved payment provider and applicable Tanzanian requirements. No payment is processed yet.</small></div></section><section className="market-join"><div><span className="hero-kicker">YOUR NEXT CUSTOMER IS OUT THERE</span><h2>Ready to grow your business?</h2><p>Join the marketplace, create your business profile and start showing customers what you offer.</p></div><button className="primary" onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Join as a business <ArrowUpRight size={16}/></button></section><footer className="market-footer"><div><b>MASSAWE ENTERPRISE</b><small>A GLOBAL MARKETPLACE. BUILT TO CONNECT.</small></div><div><button className="text-button" onClick={()=>{setAuthMode("login");setShowAuth(true)}}>Log in</button><button className="text-button" onClick={()=>{setAuthMode("register");setShowAuth(true)}}>Create account</button></div></footer>
{showAuth&&<div className="modal-shade" onMouseDown={e=>e.target===e.currentTarget&&setShowAuth(false)}><section className="auth-card auth-modal"><button className="auth-close" onClick={()=>setShowAuth(false)}><X/></button><img className="massawe-auth-logo" src={massaweLogo} alt="MASSAWE ENTERPRISE"/><p className="overline">MASSAWE ENTERPRISE</p><h1>{authMode==="login"?"Welcome back":"Create your account"}</h1><p className="muted">{authMode==="login"?"Sign in to your account.":"Create an account to discover products or grow your business in our marketplace."}</p><form onSubmit={submitAuth}>{authMode==="register"&&<input placeholder="Your full name" required value={authForm.name} onChange={e=>setAuthForm({...authForm,name:e.target.value})}/>}<input type="email" placeholder="Email address" required value={authForm.email} onChange={e=>setAuthForm({...authForm,email:e.target.value})}/><div className="password-field"><input type={showPassword?"text":"password"} placeholder="Password (10+ characters)" minLength="10" required value={authForm.password} onChange={e=>setAuthForm({...authForm,password:e.target.value})}/><button type="button" className="password-toggle" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?"Hide password":"Show password"} title={showPassword?"Hide password":"Show password"}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div><button className="primary full" disabled={busy}>{busy?"Please wait…":authMode==="login"?"Sign in":"Create account"}</button></form><button className="link" onClick={()=>setAuthMode(authMode==="login"?"register":"login")}>{authMode==="login"?"New here? Create an account":"Already have an account? Sign in"}</button></section></div>}
<div className="massawe-ai-widget"><button className="massawe-ai-launcher" onClick={()=>setAssistantOpen(v=>!v)} aria-label="Open MASSAWE AI assistant"><span>✦</span><b>MASSAWE AI</b><small>Help</small></button>{assistantOpen&&<section className="massawe-ai-panel" aria-label="MASSAWE AI Guide"><header><div><b>✦ MASSAWE AI</b><small>Your marketplace guide</small></div><button onClick={()=>setAssistantOpen(false)} aria-label="Close assistant">×</button></header><div className="massawe-ai-status">PUBLIC AI · OPEN TO EVERYONE</div><div className="massawe-ai-messages">{assistantMessages.map((m,i)=><p key={i} className={m.role}><span>{m.text}</span>{m.role==="assistant"&&<button type="button" className="massawe-ai-speak" onClick={()=>speakMassaweAI(m.text)} aria-label="Speak this answer">🔊</button>}</p>)}</div><div className="massawe-ai-quick"><button onClick={()=>{setAssistantInput("How do I create an account?")}}>Create account</button><button onClick={()=>{setAssistantInput("How do I add a product?")}}>Add product</button><button onClick={()=>{setAssistantInput("How do I register my business?")}}>Register business</button></div><form onSubmit={askMassaweAI}><button type="button" className={"massawe-ai-mic"+(voiceListening?" listening":"")} onClick={startMassaweVoice} aria-label="Speak your question" title="Speak your question">{voiceListening?"●":"🎙"}</button><input value={assistantInput} onChange={e=>setAssistantInput(e.target.value)} placeholder="Ask or speak to MASSAWE AI..." aria-label="Ask MASSAWE AI"/><button type="submit" aria-label="Send question">➤</button></form></section>}</div>{notice&&<div className="toast">{notice}</div>}</div>;
return <div className="layout"><aside className={`sidebar ${mobile?"open":""}`}><div className="brand"><img className="massawe-sidebar-logo" src={massaweLogo} alt="MASSAWE ENTERPRISE"/><button className="close-mobile" onClick={()=>setMobile(false)}><X/></button></div><div className="store-chip"><div className="avatar">ME</div><div><b>Massawe Enteprice</b><small>Commerce admin</small></div></div><div className="nav-label">WORKSPACE</div>{nav.map(([n,Icon])=><button key={n} className={`nav ${page===n?"selected":""}`} onClick={()=>{setPage(n);setMobile(false)}}><Icon size={17}/>{n}{n==="Orders"&&orders.length>0&&<span className="count">{orders.length}</span>}</button>)}<div className="side-bottom"><div className="avatar">{user?.name?.[0]||"A"}</div><div className="user-name"><b>{user?.name}</b><small>{user?.role}</small></div><button className="icon-button" onClick={logout} title="Sign out"><LogOut size={16}/></button></div></aside>
<main className="main"><header className="topbar"><button className="icon-button mobile-only" onClick={()=>setMobile(true)}><Menu/></button><div className="breadcrumbs">Store <span>/</span> <b>{page}</b></div><div className="top-right"><button className="outline" onClick={()=>setPage("Online Store")}>View store <ArrowUpRight size={14}/></button><div className="avatar">ME</div></div></header>
<div className="content"><div className="page-head"><div><div className="overline">STORE MANAGEMENT</div><h1>{page==="Overview"?"Good morning, "+(user?.name||"Admin"):page}</h1><p className="muted">{({Overview:"Here's what's happening with your store.",Intelligence:"MASSAWE ENTERPRISE luxury super-marketplace intelligence hub.",Businesses:"Review and approve marketplace businesses.", "My Business":"Register and manage your business profile.",Connections:"Discover approved businesses and manage partnership requests.",Products:"Manage your catalogue, pricing and inventory.",Orders:"Review orders and manage fulfilment.",Customers:"Your customer accounts and relationships.",Discounts:"Create promotional discount codes.",Analytics:"Review sales and business performance.",Settings:"Store configuration and account settings."})[page]||"Manage this part of your business."}</p></div><div className="actions">{page==="Products"&&<button className="primary" onClick={()=>openProduct()}>＋ Add product</button>}{page==="Discounts"&&<button className="primary" onClick={()=>{setForm({});setModal("discount")}}>＋ Create discount</button>}</div></div>
{page==="Overview"&&<><div className="stats">{[[ "Total sales",money(dashboard.revenue),"TZS settled payments",Wallet],[ "Orders",dashboard.orders??orders.length,"Recorded orders",ClipboardList],[ "Products",dashboard.products??products.length,"Catalogue items",Package],[ "Customers",dashboard.customers??customers.length,"Customer accounts",Users]].map(([a,b,c,I])=><div className="panel stat" key={a}><div className="stat-top">{a}<I size={18}/></div><h2>{b??"—"}</h2><small>{c}</small></div>)}</div><div className="columns"><section className="panel"><div className="panel-title"><div><h3>Recent orders</h3><p>Latest customer activity</p></div><button className="text-button" onClick={()=>setPage("Orders")}>View all →</button></div><OrderTable orders={orders.slice(0,6)} updateOrder={updateOrder}/></section><section className="panel"><div className="panel-title"><div><h3>Store checklist</h3><p>Prepare your business to sell online</p></div></div>{["Add products","Set delivery rates","Connect payment provider","Publish store policies","Set up custom domain"].map((x,i)=><div className="check-row" key={x}><span className="check-icon">{i===0&&products.length?"✓":i+1}</span><div><b>{x}</b><small>{i===0&&products.length?"Products added":"Setup required"}</small></div></div>)}</section></div></>}
{page==="Intelligence"&&<Intelligence products={products} orders={orders} customers={customers} businesses={businesses}/>}
{page==="Businesses"&&<div className="panel table-wrap"><h3 style={{padding:"16px"}}>Business applications</h3><table><thead><tr><th>BUSINESS</th><th>OWNER</th><th>CONTACT</th><th>LOCATION</th><th>STATUS</th><th>REVIEW</th></tr></thead><tbody>{businesses.map(b=><tr key={b.id}><td><b>{b.name}</b></td><td>{b.owner_id}</td><td>{b.email||"—"} / {b.phone||"—"}</td><td>{b.location||"—"}</td><td>{b.status}</td><td><button className="primary" onClick={()=>setBusinessStatus(b.id,"approved")}>Approve</button><button className="outline" onClick={()=>setBusinessStatus(b.id,"suspended")}>Suspend</button></td></tr>)}</tbody></table>{!businesses.length&&<Empty title="No businesses yet" text="New business applications will appear here."/>}</div>}
{page==="My Business"&&<><section className="panel" style={{padding:18,marginBottom:16}}><div className="panel-title"><div><h3>Register your business</h3><p>Applications are reviewed before products can be listed.</p></div></div><form className="form" style={{padding:18}} onSubmit={registerBusiness}><Field label="Business name"><input required value={businessForm.name} onChange={e=>setBusinessForm({...businessForm,name:e.target.value})}/></Field><Field label="Category"><input value={businessForm.category} onChange={e=>setBusinessForm({...businessForm,category:e.target.value})}/></Field><Field label="Business email"><input type="email" value={businessForm.email} onChange={e=>setBusinessForm({...businessForm,email:e.target.value})}/></Field><Field label="Phone number"><input value={businessForm.phone} onChange={e=>setBusinessForm({...businessForm,phone:e.target.value})}/></Field><Field label="Location"><input value={businessForm.location} onChange={e=>setBusinessForm({...businessForm,location:e.target.value})}/></Field><Field label="Website"><input value={businessForm.website} onChange={e=>setBusinessForm({...businessForm,website:e.target.value})}/></Field><Field label="Description" full><textarea value={businessForm.description} onChange={e=>setBusinessForm({...businessForm,description:e.target.value})}/></Field><div className="modal-actions"><button className="primary" disabled={busy}>{busy?"Submitting…":"Submit business"}</button></div></form></section><section className="panel table-wrap"><div className="panel-title"><div><h3>Your business applications</h3><p>Approved businesses can start listing products.</p></div></div><table><thead><tr><th>BUSINESS</th><th>CATEGORY</th><th>STATUS</th><th>SUBMITTED</th></tr></thead><tbody>{businesses.filter(b=>b.owner_id===user?.id).map(b=><tr key={b.id}><td><b>{b.name}</b></td><td>{b.category||"—"}</td><td><span className={`pill ${b.status==="approved"?"green":"orange"}`}>{b.status}</span></td><td>{new Date(b.created_at).toLocaleDateString()}</td></tr>)}</tbody></table></section></>}
{page==="Connections"&&(()=>{const own=businesses.filter(b=>b.owner_id===user?.id&&b.status==="approved");const ownIds=own.map(b=>b.id);const directory=businesses.filter(b=>b.status==="approved"&&b.owner_id!==user?.id);const incoming=connections.filter(x=>ownIds.includes(x.target_business_id)&&x.status==="pending");const outgoing=connections.filter(x=>ownIds.includes(x.requester_business_id)||(ownIds.includes(x.target_business_id)&&x.status==="accepted"));const businessName=id=>businesses.find(b=>b.id===id)?.name||"Business";return <div className="connection-hub"><section className="panel connection-intro"><div><span className="overline">MASSAWE BUSINESS NETWORK</span><h2>Grow through partnerships</h2><p>Discover approved businesses, introduce your company and build trusted partnerships across the marketplace.</p></div><div className="connection-count"><b>{connections.filter(x=>x.status==="accepted"&&(ownIds.includes(x.requester_business_id)||ownIds.includes(x.target_business_id))).length}</b><small>Active connections</small></div></section><section className="panel connection-panel"><div className="panel-title"><div><h3>Find businesses</h3><p>Send a partnership request to an approved business.</p></div></div>{own.length>0?<><label className="connection-select"><span>Send request from</span><select value={connectionBusinessId||own[0].id} onChange={e=>setConnectionBusinessId(e.target.value)}>{own.map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select></label><div className="connection-directory">{directory.map(b=>{const existing=connections.find(x=>(x.requester_business_id===(connectionBusinessId||own[0].id)&&x.target_business_id===b.id)||(x.target_business_id===(connectionBusinessId||own[0].id)&&x.requester_business_id===b.id));return <article className="connection-business" key={b.id}><div className="connection-avatar">{b.logo_url?<img src={b.logo_url} alt=""/>:"🏢"}</div><div className="connection-business-info"><b>{b.name}</b><small>{b.category||"Business"} · {b.location||"Location not provided"}</small><p>{b.description||"An approved Massawe Enterprise business."}</p></div><div className="connection-action">{existing?<span className={"pill "+(existing.status==="accepted"?"green":"orange")}>{existing.status==="pending"?"Request pending":existing.status}</span>:<button className="primary" onClick={()=>sendBusinessConnection(b.id)}>Connect</button>}</div></article>})}{!directory.length&&<Empty title="No partner businesses to show yet" text="As more businesses are approved, they will appear here."/>}</div></>:<div className="connection-empty"><b>Your business needs approval first</b><p>Register your business and wait for approval before sending partnership requests.</p><button className="primary" onClick={()=>setPage("My Business")}>Register my business</button></div>}</section><div className="connection-columns"><section className="panel connection-panel"><div className="panel-title"><div><h3>Incoming requests</h3><p>Requests sent to your businesses.</p></div><span className="count">{incoming.length}</span></div>{incoming.map(x=><article className="connection-request" key={x.id}><div><b>{businessName(x.requester_business_id)}</b><small>Wants to connect with {businessName(x.target_business_id)}</small><small>{new Date(x.created_at).toLocaleDateString()}</small></div><div className="connection-buttons"><button className="primary" onClick={()=>respondBusinessConnection(x.id,"accepted")}>Accept</button><button className="outline" onClick={()=>respondBusinessConnection(x.id,"rejected")}>Decline</button></div></article>)}{!incoming.length&&<Empty title="No incoming requests" text="New partnership requests will appear here."/>}</section><section className="panel connection-panel"><div className="panel-title"><div><h3>Sent requests & connections</h3><p>Track the partnerships you have started.</p></div></div>{outgoing.map(x=><article className="connection-request" key={x.id}><div><b>{businessName(ownIds.includes(x.requester_business_id)?x.target_business_id:x.requester_business_id)}</b><small>{x.status==="accepted"?"Connected business":"From "+businessName(x.requester_business_id)}</small></div><span className={"pill "+(x.status==="accepted"?"green":x.status==="pending"?"orange":"gray")}>{x.status}</span></article>)}{!outgoing.length&&<Empty title="No sent requests yet" text="Find a business above and send your first request."/>}</section></div></div>})()}{page==="Finance"&&<><div className="panel" style={{padding:18,marginBottom:16}}><h3>5% marketplace commission</h3><p className="muted">Commission is recorded automatically when a trusted payment service confirms an order as paid. Refunds reverse earned commission. Seller payouts and live customer payments still require a connected payment gateway.</p><b>Commission rate: 5% of eligible approved-business product sales.</b></div><div className="panel table-wrap"><h3 style={{padding:"16px"}}>Commission ledger</h3><table><thead><tr><th>BUSINESS</th><th>ORDER</th><th>SALE</th><th>RATE</th><th>COMMISSION</th><th>STATUS</th></tr></thead><tbody>{commissions.map(c=><tr key={c.id}><td>{c.businesses?.name||c.business_id}</td><td>{c.order_id}</td><td>{new Intl.NumberFormat("en-TZ",{style:"currency",currency:c.currency||"TZS",maximumFractionDigits:2}).format(Number(c.sale_amount||0))}</td><td>{c.commission_rate}%</td><td>{new Intl.NumberFormat("en-TZ",{style:"currency",currency:c.currency||"TZS",maximumFractionDigits:2}).format(Number(c.commission_amount||0))}</td><td>{c.status}</td></tr>)}</tbody></table>{!commissions.length&&<Empty title="No commissions yet" text="Records appear after an approved business product is paid for."/>}</div></>}
{page==="Products"&&<><div className="toolbar"><div className="search"><Search size={16}/><input placeholder="Search products" value={query} onChange={e=>setQuery(e.target.value)}/></div><span>{filtered.length} products</span></div><div className="panel table-wrap"><table><thead><tr><th>PRODUCT</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td><div className="product-cell"><div className="product-img">{p.imageUrl?<img src={p.imageUrl}/>:<Package/>}</div><div><b>{p.title}</b><small>{p.sku||p.slug}</small></div></div></td><td>{money(p.price)}</td><td>{p.stock}</td><td><span className={`pill ${p.active?"green":"gray"}`}>{p.active?"Active":"Draft"}</span></td><td><button className="icon-button" onClick={()=>openProduct(p)}><Edit size={15}/></button><button className="icon-button danger" onClick={()=>deleteProduct(p.id)}><Trash2 size={15}/></button></td></tr>)}</tbody></table>{!filtered.length&&<Empty title="No products found" text="Add a product to start building your catalogue."/>}</div></>}
{page==="Orders"&&<div className="panel table-wrap"><OrderTable orders={orders} updateOrder={updateOrder}/></div>}
{page==="Customers"&&<div className="panel table-wrap"><table><thead><tr><th>CUSTOMER</th><th>EMAIL</th><th>PHONE</th><th>JOINED</th><th>ORDERS</th></tr></thead><tbody>{customers.map(c=><tr key={c.id}><td><b>{c.name}</b></td><td>{c.email}</td><td>{c.phone||"—"}</td><td>{new Date(c.createdAt).toLocaleDateString()}</td><td>{c._count.orders}</td></tr>)}</tbody></table></div>}
{page==="Discounts"&&<div className="panel table-wrap"><table><thead><tr><th>CODE</th><th>DISCOUNT</th><th>USES</th><th>STATUS</th><th></th></tr></thead><tbody>{discounts.map(d=><tr key={d.id}><td><b>{d.code}</b></td><td>{d.percentOff?d.percentOff+"%":money(d.amountOff)}</td><td>{d.usedCount}</td><td><span className="pill green">{d.active?"Active":"Inactive"}</span></td><td>{d.expiresAt?new Date(d.expiresAt).toLocaleDateString():"No expiry"}</td></tr>)}</tbody></table></div>}
{page==="Analytics"&&<div className="stats">{[[ "Revenue",money(dashboard.revenue)],[ "Orders",dashboard.orders],[ "Products",dashboard.products],[ "Customers",dashboard.customers]].map(([k,v])=><div className="panel stat" key={k}><small>{k}</small><h2>{v??"—"}</h2></div>)}</div>}
{!["Overview","Intelligence","Products","Orders","Customers","Discounts","Analytics"].includes(page)&&<div className="panel setup-panel"><div className="setup-icon"><Settings size={26}/></div><h2>{page} configuration</h2><p>This module is reserved in the platform navigation. Connect the relevant provider or configure the business workflow before enabling it for live operations.</p><div className="notice"><AlertCircle size={17}/> Payment processing, shipping, marketing campaigns and POS require provider credentials and integration work.</div></div>}
</div></main>
{user?.id===MASSAWE_OWNER_ID&&user?.role==="owner"&&<div className="massawe-ai-widget jarvis-widget"><button className="massawe-ai-launcher" onClick={()=>setJarvisOpen(v=>!v)} aria-label="Open private MASSAWE JARVIS"><span>✦</span><b>MASSAWE JARVIS</b><small>Private</small></button>{jarvisOpen&&<section className="massawe-ai-panel" aria-label="Private MASSAWE JARVIS"><header><div><b>✦ MASSAWE JARVIS</b><small>Private owner assistant</small></div><button onClick={()=>setJarvisOpen(false)} aria-label="Close JARVIS">×</button></header><div className="massawe-ai-status">OWNER VERIFIED · PRIVATE</div><div className="massawe-ai-messages">{jarvisMessages.map((m,i)=><p key={i} className={m.role}><span>{m.text}</span>{m.role==="assistant"&&<button type="button" className="massawe-ai-speak" onClick={()=>speakJarvis(m.text)} aria-label="Speak JARVIS answer">🔊</button>}</p>)}</div><form onSubmit={askJarvis}><button type="button" className={"massawe-ai-mic"+(jarvisVoiceListening?" listening":"")} onClick={startJarvisVoice} aria-label="Speak to JARVIS">{jarvisVoiceListening?"●":"🎙"}</button><input value={jarvisInput} onChange={e=>setJarvisInput(e.target.value)} placeholder="Talk to your private JARVIS..." aria-label="Ask MASSAWE JARVIS"/><button type="submit" aria-label="Send to JARVIS">➤</button></form></section>}</div>}
<div className="massawe-ai-widget"><button className="massawe-ai-launcher" onClick={()=>setAssistantOpen(v=>!v)} aria-label="Open MASSAWE AI assistant"><span>✦</span><b>MASSAWE AI</b><small>Help</small></button>{assistantOpen&&<section className="massawe-ai-panel" aria-label="MASSAWE AI Guide"><header><div><b>✦ MASSAWE AI</b><small>Your marketplace guide</small></div><button onClick={()=>setAssistantOpen(false)} aria-label="Close assistant">×</button></header><div className="massawe-ai-status">PUBLIC AI · OPEN TO EVERYONE</div><div className="massawe-ai-messages">{assistantMessages.map((m,i)=><p key={i} className={m.role}>{m.text}</p>)}</div><div className="massawe-ai-quick"><button onClick={()=>setAssistantInput("How do I create an account?")}>Create account</button><button onClick={()=>setAssistantInput("How do I add a product?")}>Add product</button><button onClick={()=>setAssistantInput("How do I register my business?")}>Register business</button></div><form onSubmit={askMassaweAI}><input value={assistantInput} onChange={e=>setAssistantInput(e.target.value)} placeholder="Ask or speak to MASSAWE AI..." aria-label="Ask MASSAWE AI"/><button type="submit" aria-label="Send question">➤</button></form></section>}</div>
{notice&&<div className="toast">{notice}</div>}
{modal&&<div className="modal-shade" onMouseDown={e=>e.target===e.currentTarget&&setModal("")}><section className="modal"><div className="modal-head"><div><h2>{modal==="product"?(editing?"Edit product":"Add product"):"Create discount"}</h2><p>Enter accurate information for your store.</p></div><button className="icon-button" onClick={()=>setModal("")}><X/></button></div>{modal==="product"?<form onSubmit={saveProduct} className="form"><Field label="Product title"><input required value={form.title||""} onChange={e=>setForm({...form,title:e.target.value,slug:form.slug||e.target.value.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-")})}/></Field><Field label="URL slug"><input required value={form.slug||""} onChange={e=>setForm({...form,slug:e.target.value})}/></Field><Field label="Price (TZS)"><input type="number" min="0" required value={form.price??0} onChange={e=>setForm({...form,price:e.target.value})}/></Field><Field label="Stock quantity"><input type="number" min="0" required value={form.stock??0} onChange={e=>setForm({...form,stock:e.target.value})}/></Field><Field label="SKU"><input value={form.sku||""} onChange={e=>setForm({...form,sku:e.target.value})}/></Field><Field label="Category"><input value={form.category||""} onChange={e=>setForm({...form,category:e.target.value})}/></Field><Field label="Business"><select value={form.business_id||""} onChange={e=>setForm({...form,business_id:e.target.value})}><option value="">Massawe Enterprise</option>{businesses.filter(b=>b.owner_id===user?.id&&b.status==="approved").map(b=><option key={b.id} value={b.id}>{b.name}</option>)}</select></Field><Field label="Image URL"><input type="url" value={form.imageUrl||""} onChange={e=>setForm({...form,imageUrl:e.target.value})}/></Field><Field label="Status"><select value={form.active?"true":"false"} onChange={e=>setForm({...form,active:e.target.value==="true"})}><option value="true">Active</option><option value="false">Draft</option></select></Field><Field label="Description" full><textarea value={form.description||""} onChange={e=>setForm({...form,description:e.target.value})}/></Field><div className="modal-actions"><button type="button" className="outline" onClick={()=>setModal("")}>Cancel</button><button className="primary" disabled={busy}>{busy?"Saving…":"Save product"}</button></div></form>:<form onSubmit={createDiscount} className="form"><Field label="Discount code"><input required value={form.code||""} onChange={e=>setForm({...form,code:e.target.value.toUpperCase()})}/></Field><Field label="Percentage off"><input type="number" min="1" max="100" required value={form.percentOff||""} onChange={e=>setForm({...form,percentOff:e.target.value})}/></Field><div className="modal-actions"><button type="button" className="outline" onClick={()=>setModal("")}>Cancel</button><button className="primary">Create discount</button></div></form>}</section></div>}
</div>}

function Intelligence({products=[],orders=[],customers=[],businesses=[]}){
 const revenue=orders.reduce((sum,o)=>sum+Number(o.total||o.total_tzs||0),0);
 const repeat=customers.filter(c=>Number(c._count?.orders||c.order_count||0)>1);
 const newCustomers=customers.filter(c=>Number(c._count?.orders||c.order_count||0)<=1);
 const lowStock=products.filter(p=>Number(p.stock??p.inventory_quantity??0)>0&&Number(p.stock??p.inventory_quantity??0)<=5);
 const outOfStock=products.filter(p=>Number(p.stock??p.inventory_quantity??0)<=0);
 const pending=businesses.filter(b=>b.status==="pending").length;
 const capabilities=[
  ["Predictive delivery planning","Estimate fulfilment windows, flag late-risk orders and plan delivery capacity.","Needs delivery partner and shipment-history integration","🚚","setup"],
  ["Automated customer segmentation","Group customers into repeat, new and high-value cohorts using available order history.","Live rule-based segments from available customer order counts","👥","live"],
  ["Automated business insights","Surface sales, order, catalogue and stock signals for owner decisions.","Live basic insights from loaded store data","📊","live"],
  ["Intelligent pricing tools","Review stock and pricing signals; future version can model demand and competitor prices.","Stock-based review flags only; no automatic price changes","💹","preview"],
  ["Personalised shopping experiences","Prepare product recommendations and tailored storefront content.","Needs customer-event and recommendation data","✨","setup"],
  ["Automated seller onboarding","Collect business applications and move them through approval stages.","Application submission is available; approval remains owner-reviewed","🧾","partial"],
  ["Automated business verification workflows","Track evidence, verification checks and seller approval decisions.","Basic pending/approved status exists; identity checks need a provider","🛡️","partial"],
  ["Smart dispute management","Centralise complaints, evidence, response deadlines and resolution outcomes.","Needs disputes workflow and database tables","⚖️","setup"],
  ["Intelligent marketplace moderation","Review listings and seller activity for policy and safety signals.","Needs moderation rules and review queue","🔎","setup"],
  ["Multi-store management","Manage multiple brands, branches, catalogues and staff from one owner account.","Needs store/branch data model and access controls","🏬","setup"],
  ["White-label storefronts","Give approved sellers branded storefronts and custom domains.","Needs theme, domain and tenant configuration","🎨","setup"],
  ["Marketplace franchise expansion","Support regional operators with permissions, territories and reporting.","Expansion module planned; requires franchise agreements and controls","🌍","planned"],
  ["Global business ecosystem","Connect sellers, buyers and partners across regions and currencies.","TZS/USD fields exist; tax, logistics and regional compliance need setup","🌐","planned"]
 ];
 const statusLabel={live:"Available now",partial:"Basic workflow",preview:"Preview",setup:"Integration needed",planned:"Expansion roadmap"};
 return <div className="intel-wrap">
  <section className="intel-hero"><div><span className="intel-kicker">MASSAWE ENTERPRISE · LUXURY SUPER-MARKETPLACE</span><h2>One ecosystem. Smarter decisions.</h2><p>Business intelligence and the next-generation marketplace control centre.</p></div><div className="intel-orb">✦</div></section>
  <div className="intel-stats"><article><small>Sales value in loaded orders</small><b>{money(revenue)}</b></article><article><small>Repeat customers</small><b>{repeat.length}</b></article><article><small>Low-stock products</small><b>{lowStock.length}</b></article><article><small>Seller applications pending</small><b>{pending}</b></article></div>
  <div className="intel-columns">
   <section className="panel intel-insights"><div className="panel-title"><div><h3>Automated business insights</h3><p>Rule-based signals from the data currently available</p></div><span className="intel-live">● DATA VIEW</span></div>
    <div className="intel-signal"><span>📦</span><div><b>Inventory attention</b><p>{outOfStock.length} products appear out of stock and {lowStock.length} have five or fewer units. Review replenishment before promoting them.</p></div></div>
    <div className="intel-signal"><span>🤝</span><div><b>Customer relationships</b><p>{repeat.length} repeat customers and {newCustomers.length} new/one-order customers are visible in the loaded customer data.</p></div></div>
    <div className="intel-signal"><span>🧑‍💼</span><div><b>Seller onboarding</b><p>{pending} business applications are awaiting owner review.</p></div></div>
    <div className="intel-signal"><span>💡</span><div><b>Pricing review</b><p>Use low-stock and product-price information as a review prompt. Demand-based price optimisation is not active yet.</p></div></div>
   </section>
   <section className="panel intel-segments"><div className="panel-title"><div><h3>Customer segments</h3><p>Simple cohorts from available order counts</p></div></div>
    <div className="segment-row"><span>Repeat customers</span><b>{repeat.length}</b></div><div className="segment-bar"><i style={{width:customers.length?Math.min(100,repeat.length/customers.length*100)+"%":"0%"}}/></div>
    <div className="segment-row"><span>New / one-order customers</span><b>{newCustomers.length}</b></div><div className="segment-bar orange"><i style={{width:customers.length?Math.min(100,newCustomers.length/customers.length*100)+"%":"0%"}}/></div>
    <p className="intel-footnote">High-value scoring and personalised campaigns need reliable customer spend and engagement history.</p>
   </section>
  </div>
  <div className="intel-section-title"><div><span className="intel-kicker">PLATFORM CAPABILITIES</span><h3>Super-marketplace feature centre</h3></div><span>{capabilities.length} modules</span></div>
  <div className="intel-feature-grid">{capabilities.map(([name,desc,detail,emoji,status])=><article className="intel-feature" key={name}><div className="intel-feature-top"><span>{emoji}</span><small className={"intel-status "+status}>{statusLabel[status]}</small></div><h4>{name}</h4><p>{desc}</p><small className="intel-detail">{detail}</small></article>)}</div>
  <p className="intel-disclaimer">This centre reports only on data the store currently provides. Features marked integration needed or roadmap are not yet live, and it does not automatically change prices, verify identities, resolve disputes or book deliveries.</p>
 </div>;
}

function Field({label,children,full}){return <label className={`field ${full?"full":""}`}><span>{label}</span>{children}</label>}
function Empty({title,text}){return <div className="empty"><b>{title}</b><p>{text}</p></div>}
function OrderTable({orders,updateOrder}){return <table><thead><tr><th>ORDER</th><th>CUSTOMER</th><th>DATE</th><th>TOTAL</th><th>PAYMENT</th><th>ORDER STATUS</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td><b>{o.orderNumber}</b></td><td>{o.customerName}</td><td>{new Date(o.createdAt).toLocaleDateString()}</td><td>{money(o.total)}</td><td><span className={`pill ${o.paymentStatus==="PAID"?"green":"orange"}`}>{o.paymentStatus}</span></td><td><select className="status-select" value={o.status} onChange={e=>updateOrder(o.id,e.target.value)}>{["PENDING","PAID","PROCESSING","FULFILLED","CANCELLED","REFUNDED"].map(s=><option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table>}
createRoot(document.getElementById("root")).render(<App/>);
