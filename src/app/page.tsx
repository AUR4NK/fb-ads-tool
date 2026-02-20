"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Facebook,
  Plus,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Target,
  Users,
  BarChart3,
  Settings,
  Bell,
  Search,
  Filter,
  MoreVertical,
  Play,
  Pause,
  Trash2,
  Edit3,
  Copy,
  Eye,
  MousePointer,
  ShoppingCart,
  Zap,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Calendar,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  Activity,
  Globe,
  Layers,
  Image as ImageIcon,
  Video,
  FileText,
  TestTube,
  Calculator,
  Sparkles,
  Moon,
  Sun,
  Menu,
  X,
  Bot,
  MessageSquare,
  Send,
  RefreshCw,
  Download,
  Upload,
  ExternalLink,
  Link,
  Monitor,
  Smartphone,
  Tablet,
  Tv,
  Gift,
  Heart,
  Star,
  Award,
  Crown,
  Diamond,
  Flame,
  Rocket,
  Brain,
  Cpu,
  Database,
  EyeOff,
  Sliders,
  UserPlus,
  FilterIcon,
  MapPin,
  Languages,
  HeartHandshake,
  Building2,
  Briefcase,
  GraduationCap,
  Home,
  Wallet,
  PiggyBank,
  Percent,
  TrendingUpIcon,
  LineChart,
  BarChart2,
  PieChartIcon,
  Share2,
  Link2,
  LayersIcon,
  ZapIcon,
  RefreshCwIcon,
  Mail,
  Code,
  Webhook,
  UsersIcon,
  UserCheck,
  UserX,
  PersonStanding,
  Flags,
  Globe2,
  TargetIcon,
  Radio,
  TvIcon,
  Newspaper,
  Gamepad2,
  Music,
  Camera,
  BookOpen,
  Coffee,
  ShoppingBag,
  Package,
  Truck,
  CreditCard,
  Banknote,
  Coins,
  CurrencyDollar,
  Scales,
  Gauge,
  Compass,
  Anchor,
  Layout,
  LayoutGrid,
  MousePointerClick,
  Type,
  Square,
  Circle,
  Move,
  GripVertical,
  Save,
  Eye as EyeIcon,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
} from "lucide-react";
import {
  LineChart as RechartsLineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPie,
  Pie,
  Cell,
  Legend,
  FunnelChart,
  Funnel,
  LabelList,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// ==================== TYPES ====================
interface AdAccount {
  id: string;
  name: string;
  accountId: string;
  currency: string;
  timezone: string;
  status: string;
  totalSpent: number;
  totalRevenue: number;
}

interface Campaign {
  id: string;
  name: string;
  objective: string;
  status: string;
  budgetType: string;
  budgetAmount: number;
  spentAmount: number;
  revenue: number;
  roas: number;
  ctr: number;
  cpc: number;
  conversions: number;
  clicks: number;
  impressions: number;
}

interface AIRecommendation {
  id: string;
  type: string;
  title: string;
  description: string;
  impact: string;
  potentialSavings?: number;
  potentialRevenue?: number;
  status: string;
}

interface Competitor {
  id: string;
  name: string;
  domain?: string;
  industry?: string;
  estimatedBudget?: number;
  estimatedReach?: number;
  topKeywords: string[];
  adCount: number;
  avgCTR?: number;
  avgCPC?: number;
}

interface TargetingAudience {
  id: string;
  name: string;
  type: string;
  size: number;
  ageMin: number;
  ageMax: number;
  genders: string[];
  locations: string[];
  interests: string[];
  behaviors: string[];
}

interface AdCopy {
  id: string;
  product: string;
  targetAudience: string;
  tone: string;
  style: string;
  headlines: string[];
  descriptions: string[];
  callToActions: string[];
}

interface FunnelData {
  stage: string;
  count: number;
  value: number;
  dropoff: number;
}

interface PixelEvent {
  id: string;
  eventName: string;
  eventCategory: string;
  eventCount: number;
  eventValue: number;
  isActive: boolean;
}

interface LookalikeAudience {
  id: string;
  name: string;
  sourceType: string;
  similarity: number;
  estimatedSize?: number;
  status: string;
}

interface PlacementData {
  placement: string;
  platform: string;
  impressions: number;
  clicks: number;
  spent: number;
  conversions: number;
  roas: number;
  ctr: number;
}

interface SeasonalTemplate {
  id: string;
  name: string;
  event: string;
  industry?: string;
  objective: string;
  suggestedBudget: { min: number; max: number };
  creativeThemes: string[];
  timeline: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  message: string;
  timestamp: Date;
}

interface Alert {
  id: string;
  type: string;
  title: string;
  message: string;
  severity: string;
  isRead: boolean;
}

// Website Builder Types
interface Website {
  id: string;
  name: string;
  description?: string;
  domain?: string;
  subdomain?: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  status: string;
  pages: WebsitePage[];
}

interface WebsitePage {
  id: string;
  name: string;
  slug: string;
  title?: string;
  isHomepage: boolean;
  components: WebsiteComponent[];
}

interface WebsiteComponent {
  id: string;
  type: string;
  category: string;
  order: number;
  content: Record<string, unknown>;
  styles: Record<string, string>;
  pixelEvents: PixelEventBinding[];
}

interface PixelEventBinding {
  eventName: string;
  trigger: string; // click, view, hover
  parameters: Record<string, unknown>;
}

// ==================== MOCK DATA ====================
const mockAdAccounts: AdAccount[] = [
  { id: "1", name: "Toko Elektronik Pro", accountId: "act_123456789", currency: "USD", timezone: "Asia/Jakarta", status: "active", totalSpent: 15420.50, totalRevenue: 48750.00 },
  { id: "2", name: "Fashion Store ID", accountId: "act_987654321", currency: "IDR", timezone: "Asia/Jakarta", status: "active", totalSpent: 8500.00, totalRevenue: 28900.00 },
  { id: "3", name: "Kosmetik Premium", accountId: "act_456789123", currency: "USD", timezone: "Asia/Jakarta", status: "paused", totalSpent: 3200.00, totalRevenue: 9800.00 },
];

const mockCampaigns: Campaign[] = [
  { id: "1", name: "Ramadhan Sale 2024", objective: "CONVERSIONS", status: "active", budgetType: "daily", budgetAmount: 500, spentAmount: 425.50, revenue: 1850.00, roas: 4.35, ctr: 2.8, cpc: 0.45, conversions: 45, clicks: 945, impressions: 33750 },
  { id: "2", name: "Brand Awareness Q1", objective: "AWARENESS", status: "active", budgetType: "lifetime", budgetAmount: 5000, spentAmount: 3200.00, revenue: 0, roas: 0, ctr: 1.5, cpc: 0.32, conversions: 0, clicks: 10000, impressions: 650000 },
  { id: "3", name: "Lead Gen - Webinar", objective: "LEADS", status: "paused", budgetType: "daily", budgetAmount: 200, spentAmount: 156.00, revenue: 750.00, roas: 4.81, ctr: 3.2, cpc: 0.28, conversions: 125, clicks: 557, impressions: 17406 },
  { id: "4", name: "Retargeting - Cart Abandoners", objective: "CONVERSIONS", status: "active", budgetType: "daily", budgetAmount: 300, spentAmount: 287.50, revenue: 2100.00, roas: 7.30, ctr: 4.5, cpc: 0.52, conversions: 38, clicks: 553, impressions: 12288 },
  { id: "5", name: "New Product Launch", objective: "TRAFFIC", status: "active", budgetType: "daily", budgetAmount: 400, spentAmount: 180.00, revenue: 650.00, roas: 3.61, ctr: 2.1, cpc: 0.38, conversions: 18, clicks: 473, impressions: 22523 },
];

const mockAIRecommendations: AIRecommendation[] = [
  { id: "1", type: "budget_optimization", title: "Tingkatkan Budget Campaign Retargeting", description: "Campaign 'Retargeting - Cart Abandoners' memiliki ROAS 7.3x. Tingkatkan budget 30% untuk maksimalkan profit.", impact: "high", potentialRevenue: 630, status: "pending" },
  { id: "2", type: "targeting", title: "Perluas Audience Interest", description: "Tambahkan interest 'Online Shopping' dan 'Discount Shopping' untuk meningkatkan reach 25%.", impact: "medium", potentialRevenue: 250, status: "pending" },
  { id: "3", type: "creative", title: "Refresh Creative Campaign Ramadhan", description: "Creative sudah 14 hari berjalan. CTR turun 15%. Ganti dengan varian baru.", impact: "high", potentialSavings: 85, status: "pending" },
  { id: "4", type: "bidding", title: "Optimasi Bid Strategy", description: "Ubah dari LOWEST_COST ke TARGET_COST untuk campaign Lead Gen. Potensi penghematan 20%.", impact: "medium", potentialSavings: 32, status: "pending" },
  { id: "5", type: "pause", title: "Pause Campaign Brand Awareness", description: "ROAS 0 selama 7 hari terakhir. Pertimbangkan untuk pause atau ubah objective.", impact: "high", potentialSavings: 500, status: "pending" },
];

const mockCompetitors: Competitor[] = [
  { id: "1", name: "ElectroMart", domain: "electromart.com", industry: "Electronics", estimatedBudget: 15000, estimatedReach: 2500000, topKeywords: ["smartphone", "laptop", "gadget"], adCount: 45, avgCTR: 2.3, avgCPC: 0.52 },
  { id: "2", name: "GadgetZone", domain: "gadgetzone.id", industry: "Electronics", estimatedBudget: 8500, estimatedReach: 1200000, topKeywords: ["hp murah", "tablet", "aksesoris"], adCount: 32, avgCTR: 1.9, avgCPC: 0.41 },
  { id: "3", name: "TechStore ID", domain: "techstore.id", industry: "Electronics", estimatedBudget: 12000, estimatedReach: 1800000, topKeywords: ["laptop gaming", "pc", "monitor"], adCount: 38, avgCTR: 2.1, avgCPC: 0.48 },
];

const mockTargetingAudiences: TargetingAudience[] = [
  { id: "1", name: "Pria Dewasa Urban", type: "custom", size: 2500000, ageMin: 25, ageMax: 45, genders: ["male"], locations: ["Jakarta", "Surabaya", "Bandung"], interests: ["Technology", "Business", "Sports"], behaviors: ["Online Shoppers", "Engaged Shoppers"] },
  { id: "2", name: "Wanita Shopper", type: "custom", size: 3800000, ageMin: 18, ageMax: 35, genders: ["female"], locations: ["Indonesia"], interests: ["Fashion", "Beauty", "Shopping"], behaviors: ["Fashion Enthusiasts", "Engaged Shoppers"] },
  { id: "3", name: "Parents with Kids", type: "lookalike", size: 1500000, ageMin: 28, ageMax: 50, genders: ["male", "female"], locations: ["Indonesia"], interests: ["Parenting", "Kids", "Education"], behaviors: ["Parents"] },
];

const mockFunnelData: FunnelData[] = [
  { stage: "Impression", count: 1000000, value: 0, dropoff: 0 },
  { stage: "Click", count: 25000, value: 12500, dropoff: 97.5 },
  { stage: "Add to Cart", count: 3200, value: 96000, dropoff: 87.2 },
  { stage: "Initiate Checkout", count: 1800, value: 54000, dropoff: 43.75 },
  { stage: "Purchase", count: 450, value: 22500, dropoff: 75 },
];

const mockPixelEvents: PixelEvent[] = [
  { id: "1", eventName: "PageView", eventCategory: "top_of_funnel", eventCount: 125000, eventValue: 0, isActive: true },
  { id: "2", eventName: "ViewContent", eventCategory: "top_of_funnel", eventCount: 45000, eventValue: 0, isActive: true },
  { id: "3", eventName: "AddToCart", eventCategory: "middle_of_funnel", eventCount: 3200, eventValue: 96000, isActive: true },
  { id: "4", eventName: "InitiateCheckout", eventCategory: "middle_of_funnel", eventCount: 1800, eventValue: 54000, isActive: true },
  { id: "5", eventName: "Purchase", eventCategory: "bottom_of_funnel", eventCount: 450, eventValue: 22500, isActive: true },
];

const mockLookalikeAudiences: LookalikeAudience[] = [
  { id: "1", name: "Top Customers 1% Lookalike", sourceType: "customer_list", similarity: 1, estimatedSize: 1800000, status: "ready" },
  { id: "2", name: "Website Purchasers 3% Lookalike", sourceType: "website_visitors", similarity: 3, estimatedSize: 5200000, status: "ready" },
  { id: "3", name: "Page Fans 5% Lookalike", sourceType: "page_fans", similarity: 5, estimatedSize: 8500000, status: "ready" },
];

const mockPlacementData: PlacementData[] = [
  { placement: "Facebook Feed", platform: "facebook", impressions: 450000, clicks: 13500, spent: 2250, conversions: 180, roas: 4.2, ctr: 3.0 },
  { placement: "Instagram Feed", platform: "instagram", impressions: 320000, clicks: 8960, spent: 1680, conversions: 95, roas: 2.8, ctr: 2.8 },
  { placement: "Instagram Stories", platform: "instagram", impressions: 180000, clicks: 5400, spent: 980, conversions: 72, roas: 3.8, ctr: 3.0 },
  { placement: "Facebook Marketplace", platform: "facebook", impressions: 120000, clicks: 2400, spent: 480, conversions: 28, roas: 3.2, ctr: 2.0 },
  { placement: "Audience Network", platform: "audience_network", impressions: 280000, clicks: 4200, spent: 560, conversions: 18, roas: 1.8, ctr: 1.5 },
];

const mockSeasonalTemplates: SeasonalTemplate[] = [
  { id: "1", name: "Ramadhan & Lebaran", event: "lebaran", industry: "ecommerce", objective: "CONVERSIONS", suggestedBudget: { min: 500, max: 2000 }, creativeThemes: ["Sahur Deals", "Buka Puasa Special", "Lebaran Sale", "THR Promo"], timeline: "2 minggu sebelum Ramadhan" },
  { id: "2", name: "Harbolnas 12.12", event: "harbolnas", industry: "ecommerce", objective: "CONVERSIONS", suggestedBudget: { min: 1000, max: 5000 }, creativeThemes: ["Flash Sale", "Gratis Ongkir", "Diskon Gila-gilaan", "Bundle Hemat"], timeline: "1 bulan sebelum 12 Desember" },
  { id: "3", name: "Valentine's Day", event: "valentine", industry: "fashion", objective: "CONVERSIONS", suggestedBudget: { min: 300, max: 1500 }, creativeThemes: ["Gift for Her", "Gift for Him", "Couple Match", "Love Special"], timeline: "2 minggu sebelum 14 Februari" },
  { id: "4", name: "Independence Day", event: "independence", industry: "general", objective: "AWARENESS", suggestedBudget: { min: 200, max: 1000 }, creativeThemes: ["Merdeka Sale", "Diskon 17%", "Proudly Local", "Spirit of 45"], timeline: "1 minggu sebelum 17 Agustus" },
  { id: "5", name: "Year End Sale", event: "new_year", industry: "ecommerce", objective: "CONVERSIONS", suggestedBudget: { min: 800, max: 3000 }, creativeThemes: ["Year End Clearance", "Last Chance", "New Year Deals", "Best of 2024"], timeline: "2 minggu sebelum 31 Desember" },
];

const performanceData = [
  { date: "1 Jan", spent: 450, revenue: 1850, conversions: 42 },
  { date: "2 Jan", spent: 480, revenue: 2100, conversions: 48 },
  { date: "3 Jan", spent: 520, revenue: 1950, conversions: 45 },
  { date: "4 Jan", spent: 390, revenue: 1750, conversions: 38 },
  { date: "5 Jan", spent: 550, revenue: 2500, conversions: 55 },
  { date: "6 Jan", spent: 600, revenue: 2800, conversions: 62 },
  { date: "7 Jan", spent: 580, revenue: 2650, conversions: 58 },
];

const objectiveData = [
  { name: "Conversions", value: 45, color: "oklch(0.55 0.22 250)" },
  { name: "Traffic", value: 25, color: "oklch(0.65 0.18 150)" },
  { name: "Leads", value: 20, color: "oklch(0.70 0.16 50)" },
  { name: "Awareness", value: 10, color: "oklch(0.60 0.20 320)" },
];

const currencyRates: Record<string, number> = {
  USD: 1,
  IDR: 15500,
  EUR: 0.92,
  GBP: 0.79,
  SGD: 1.34,
  MYR: 4.47,
};

// Website Builder Mock Data
const mockWebsites: Website[] = [
  {
    id: "1",
    name: "Toko Elektronik Online",
    description: "Website e-commerce untuk produk elektronik",
    subdomain: "toko-elektronik",
    primaryColor: "#3B82F6",
    secondaryColor: "#1E40AF",
    fontFamily: "Inter",
    status: "published",
    pages: [
      { id: "p1", name: "Home", slug: "/", title: "Toko Elektronik - Home", isHomepage: true, components: [] },
      { id: "p2", name: "Products", slug: "/products", title: "Products", isHomepage: false, components: [] },
    ]
  },
  {
    id: "2",
    name: "Fashion Store",
    description: "Landing page untuk fashion brand",
    subdomain: "fashion-store",
    primaryColor: "#EC4899",
    secondaryColor: "#BE185D",
    fontFamily: "Poppins",
    status: "draft",
    pages: [
      { id: "p3", name: "Home", slug: "/", title: "Fashion Store", isHomepage: true, components: [] },
    ]
  },
  {
    id: "3",
    name: "Promo Lebaran",
    description: "Landing page promo lebaran",
    subdomain: "promo-lebaran",
    primaryColor: "#10B981",
    secondaryColor: "#059669",
    fontFamily: "Inter",
    status: "published",
    pages: [
      { id: "p4", name: "Promo", slug: "/", title: "Promo Lebaran 2024", isHomepage: true, components: [] },
    ]
  },
];

const componentLibrary = [
  // Layout
  { type: "header", category: "layout", name: "Header", icon: Layout, description: "Website header dengan logo dan navigation" },
  { type: "footer", category: "layout", name: "Footer", icon: Layout, description: "Website footer dengan links dan copyright" },
  { type: "section", category: "layout", name: "Section", icon: Square, description: "Section container untuk grouping content" },
  { type: "columns", category: "layout", name: "Columns", icon: LayoutGrid, description: "Multi-column layout" },
  
  // Content
  { type: "hero", category: "content", name: "Hero Section", icon: Maximize, description: "Full-width hero dengan headline dan CTA" },
  { type: "text", category: "content", name: "Text Block", icon: Type, description: "Text atau paragraph block" },
  { type: "image", category: "content", name: "Image", icon: ImageIcon, description: "Image atau banner" },
  { type: "video", category: "content", name: "Video", icon: Video, description: "Video embed atau background video" },
  { type: "gallery", category: "content", name: "Gallery", icon: LayoutGrid, description: "Image gallery grid" },
  
  // Commerce
  { type: "product_card", category: "commerce", name: "Product Card", icon: ShoppingBag, description: "Product card dengan image, title, price" },
  { type: "product_grid", category: "commerce", name: "Product Grid", icon: LayoutGrid, description: "Grid of product cards" },
  { type: "cart_button", category: "commerce", name: "Add to Cart Button", icon: ShoppingCart, description: "Button untuk menambah ke keranjang" },
  { type: "price", category: "commerce", name: "Price Display", icon: DollarSign, description: "Price display dengan discount" },
  
  // Forms
  { type: "contact_form", category: "form", name: "Contact Form", icon: Mail, description: "Form kontak dengan nama, email, pesan" },
  { type: "newsletter", category: "form", name: "Newsletter Signup", icon: Mail, description: "Email signup form" },
  { type: "login_form", category: "form", name: "Login Form", icon: Users, description: "Login form dengan email dan password" },
  
  // CTA
  { type: "button", category: "cta", name: "Button", icon: MousePointer, description: "Call-to-action button" },
  { type: "banner", category: "cta", name: "Promo Banner", icon: Zap, description: "Promotional banner strip" },
];

const pixelEventOptions = [
  { name: "PageView", description: "Trigger saat halaman dimuat", category: "top_of_funnel" },
  { name: "ViewContent", description: "Trigger saat melihat konten/product", category: "top_of_funnel" },
  { name: "AddToCart", description: "Trigger saat menambah ke keranjang", category: "middle_of_funnel" },
  { name: "AddToWishlist", description: "Trigger saat menambah ke wishlist", category: "middle_of_funnel" },
  { name: "InitiateCheckout", description: "Trigger saat mulai checkout", category: "middle_of_funnel" },
  { name: "AddPaymentInfo", description: "Trigger saat menambah info pembayaran", category: "middle_of_funnel" },
  { name: "Purchase", description: "Trigger saat pembelian berhasil", category: "bottom_of_funnel" },
  { name: "Lead", description: "Trigger saat mendapat lead", category: "bottom_of_funnel" },
  { name: "CompleteRegistration", description: "Trigger saat registrasi selesai", category: "bottom_of_funnel" },
  { name: "Contact", description: "Trigger saat form kontak dikirim", category: "bottom_of_funnel" },
];

// ==================== UTILITY FUNCTIONS ====================
function StatCard({ title, value, change, changeType, icon: Icon, description }: {
  title: string;
  value: string | number;
  change?: number;
  changeType?: "up" | "down";
  icon: React.ElementType;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-xl border bg-card p-6 hover:shadow-lg transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          {change !== undefined && (
            <div className={cn(
              "flex items-center gap-1 text-xs font-medium",
              changeType === "up" ? "text-green-500" : "text-red-500"
            )}>
              {changeType === "up" ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              <span>{Math.abs(change)}% dari kemarin</span>
            </div>
          )}
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
        <div className="rounded-lg bg-primary/10 p-3">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
    </motion.div>
  );
}

function formatNumber(num: number) {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toFixed(0);
}

function formatCurrency(amount: number, currency: string = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

function getStatusColor(status: string) {
  switch (status) {
    case "active": return "bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20";
    case "paused": return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20";
    case "ready": return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20";
    case "pending": return "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20";
    default: return "bg-gray-500/10 text-gray-600 dark:text-gray-400 border-gray-500/20";
  }
}

function getImpactColor(impact: string) {
  switch (impact) {
    case "high": return "bg-red-500/10 text-red-600 dark:text-red-400";
    case "medium": return "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400";
    case "low": return "bg-green-500/10 text-green-600 dark:text-green-400";
    default: return "bg-gray-500/10 text-gray-600 dark:text-gray-400";
  }
}

// ==================== MAIN COMPONENT ====================
export default function FacebookAdsDashboard() {
  const [isDark, setIsDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedAccount, setSelectedAccount] = useState<AdAccount>(mockAdAccounts[0]);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [alerts, setAlerts] = useState<Alert[]>([
    { id: "1", type: "budget_alert", title: "Budget Hampir Habis", message: "Campaign 'Ramadhan Sale 2024' sudah menggunakan 85% dari budget harian", severity: "warning", isRead: false },
    { id: "2", type: "performance_alert", title: "ROAS Menurun", message: "Campaign 'Brand Awareness Q1' ROAS turun 15%", severity: "info", isRead: false },
  ]);

  // Dialog states
  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [showROICalculator, setShowROICalculator] = useState(false);
  const [showTargetingBuilder, setShowTargetingBuilder] = useState(false);
  const [showAdCopyGenerator, setShowAdCopyGenerator] = useState(false);
  const [showCompetitorModal, setShowCompetitorModal] = useState(false);
  const [showReportScheduler, setShowReportScheduler] = useState(false);
  const [showPixelSetup, setShowPixelSetup] = useState(false);
  const [showLookalikeBuilder, setShowLookalikeBuilder] = useState(false);
  const [showSeasonalPicker, setShowSeasonalPicker] = useState(false);

  // Chat state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: "1", role: "assistant", message: "Halo! Saya AI Assistant untuk Facebook Ads. Ada yang bisa saya bantu? Saya bisa membantu dengan:\n\n• Optimasi campaign\n• Rekomendasi targeting\n• Analisis performa\n• Tips meningkatkan ROAS", timestamp: new Date() }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [showChat, setShowChat] = useState(false);

  // AI Copy Generator state
  const [copyGenerator, setCopyGenerator] = useState({
    product: "",
    targetAudience: "",
    tone: "professional",
    style: "benefit"
  });
  const [generatedCopy, setGeneratedCopy] = useState<AdCopy | null>(null);

  // Targeting Builder state
  const [targetingBuilder, setTargetingBuilder] = useState({
    name: "",
    ageMin: 18,
    ageMax: 65,
    genders: [] as string[],
    locations: [] as string[],
    interests: [] as string[],
    behaviors: [] as string[]
  });

  // Budget Pacing state
  const [budgetPacing, setBudgetPacing] = useState({
    totalBudget: 5000,
    daysRemaining: 15,
    spentToDate: 2500,
    dailyBudget: 200
  });

  // Website Builder state
  const [websites, setWebsites] = useState<Website[]>(mockWebsites);
  const [selectedWebsite, setSelectedWebsite] = useState<Website | null>(null);
  const [isEditingWebsite, setIsEditingWebsite] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  const [showPixelBinding, setShowPixelBinding] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState<WebsiteComponent | null>(null);
  const [canvasComponents, setCanvasComponents] = useState<WebsiteComponent[]>([]);
  const [showCodeExport, setShowCodeExport] = useState(false);
  const [showNewWebsite, setShowNewWebsite] = useState(false);

  // Calculate totals
  const totalSpent = campaigns.reduce((sum, c) => sum + c.spentAmount, 0);
  const totalRevenue = campaigns.reduce((sum, c) => sum + c.revenue, 0);
  const totalConversions = campaigns.reduce((sum, c) => sum + c.conversions, 0);
  const avgROAS = totalSpent > 0 ? totalRevenue / totalSpent : 0;

  // Currency conversion
  const convertCurrency = (amount: number, from: string, to: string) => {
    const usdAmount = amount / currencyRates[from];
    return usdAmount * currencyRates[to];
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const toggleCampaignStatus = (id: string) => {
    setCampaigns(campaigns.map(c => 
      c.id === id ? { ...c, status: c.status === "active" ? "paused" : "active" } : c
    ));
    toast.success("Status campaign berhasil diubah");
  };

  const applyRecommendation = (id: string) => {
    toast.success("Rekomendasi berhasil diterapkan!");
  };

  const generateAdCopy = () => {
    // Simulate AI generation
    const mockCopy: AdCopy = {
      id: Date.now().toString(),
      product: copyGenerator.product,
      targetAudience: copyGenerator.targetAudience,
      tone: copyGenerator.tone,
      style: copyGenerator.style,
      headlines: [
        `${copyGenerator.product} - Diskon Spesial Hari Ini!`,
        `Dapatkan ${copyGenerator.product} Terbaik Sekarang`,
        `${copyGenerator.product}: Solusi Terbaik untuk ${copyGenerator.targetAudience}`,
        `Jangan Lewatkan! ${copyGenerator.product} dengan Harga Terbaik`
      ],
      descriptions: [
        `Temukan ${copyGenerator.product} berkualitas tinggi dengan harga terjangkau. Gratis ongkir untuk pembelian hari ini!`,
        `${copyGenerator.product} pilihan terbaik untuk ${copyGenerator.targetAudience}. Dapatkan sekarang dengan diskon hingga 50%!`,
        `Sekarang saatnya memiliki ${copyGenerator.product} impian Anda. Pembayaran mudah, pengiriman cepat!`
      ],
      callToActions: [
        "Beli Sekarang",
        "Lihat Promo",
        "Dapatkan Diskon",
        "Shop Now"
      ]
    };
    setGeneratedCopy(mockCopy);
    toast.success("Ad copy berhasil di-generate!");
  };

  const sendChatMessage = () => {
    if (!chatInput.trim()) return;
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      message: chatInput,
      timestamp: new Date()
    };
    setChatMessages([...chatMessages, userMessage]);
    setChatInput("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "Berdasarkan analisis saya, campaign 'Retargeting - Cart Abandoners' memiliki performa terbaik dengan ROAS 7.3x. Saya sarankan untuk meningkatkan budget 20-30%.",
        "Untuk meningkatkan CTR, coba refresh creative setiap 7-14 hari dan gunakan headline yang lebih menarik dengan angka atau pertanyaan.",
        "Target audience yang ideal untuk produk Anda adalah pria/wanita usia 25-45 tahun dengan interest Shopping dan Technology.",
        "Saya melihat ada 3 campaign yang bisa di-optimize. Klik tab Recommendations untuk detail rekomendasi saya."
      ];
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        message: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  // Budget pacing calculation
  const pacingPercent = (budgetPacing.spentToDate / budgetPacing.totalBudget) * 100;
  const expectedPercent = ((15 - budgetPacing.daysRemaining) / 15) * 100;
  const pacingStatus = pacingPercent > expectedPercent + 10 ? "over" : pacingPercent < expectedPercent - 10 ? "under" : "on_track";

  return (
    <div className={cn("min-h-screen bg-background", isDark && "dark")}>
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 transform border-r bg-sidebar transition-transform duration-300 lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-16 items-center justify-between border-b px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Facebook className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg gradient-text">Ads Manager Pro</span>
          </div>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <ScrollArea className="h-[calc(100vh-4rem)]">
          <div className="space-y-1 p-3">
            <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Main</p>
            <Button variant={activeTab === "dashboard" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("dashboard")}>
              <BarChart3 className="h-4 w-4" /> Dashboard
            </Button>
            <Button variant={activeTab === "campaigns" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("campaigns")}>
              <Target className="h-4 w-4" /> Campaigns
            </Button>
            <Button variant={activeTab === "accounts" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("accounts")}>
              <Users className="h-4 w-4" /> Ad Accounts
            </Button>
            <Button variant={activeTab === "creatives" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("creatives")}>
              <ImageIcon className="h-4 w-4" /> Creative Library
            </Button>
          </div>

          <Separator className="my-2" />

          <div className="space-y-1 p-3">
            <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">AI & Automation</p>
            <Button variant={activeTab === "ai" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("ai")}>
              <Brain className="h-4 w-4" /> AI Recommendations
            </Button>
            <Button variant={activeTab === "targeting" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("targeting")}>
              <Sliders className="h-4 w-4" /> Targeting Builder
            </Button>
            <Button variant={activeTab === "copy" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("copy")}>
              <Sparkles className="h-4 w-4" /> Ad Copy Generator
            </Button>
            <Button variant={activeTab === "automation" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("automation")}>
              <Zap className="h-4 w-4" /> Automation Rules
            </Button>
          </div>

          <Separator className="my-2" />

          <div className="space-y-1 p-3">
            <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Analytics</p>
            <Button variant={activeTab === "funnel" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("funnel")}>
              <Layers className="h-4 w-4" /> Conversion Funnel
            </Button>
            <Button variant={activeTab === "pacing" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("pacing")}>
              <Gauge className="h-4 w-4" /> Budget Pacing
            </Button>
            <Button variant={activeTab === "placement" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("placement")}>
              <Monitor className="h-4 w-4" /> Placement Optimizer
            </Button>
            <Button variant={activeTab === "competitors" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("competitors")}>
              <Eye className="h-4 w-4" /> Competitor Analysis
            </Button>
          </div>

          <Separator className="my-2" />

          <div className="space-y-1 p-3">
            <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Tools</p>
            <Button variant={activeTab === "website" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("website")}>
              <Layout className="h-4 w-4" /> Website Builder
            </Button>
            <Button variant={activeTab === "pixel" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("pixel")}>
              <Code className="h-4 w-4" /> Pixel Events
            </Button>
            <Button variant={activeTab === "lookalike" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("lookalike")}>
              <UserPlus className="h-4 w-4" /> Lookalike Builder
            </Button>
            <Button variant={activeTab === "seasonal" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("seasonal")}>
              <Gift className="h-4 w-4" /> Seasonal Templates
            </Button>
            <Button variant={activeTab === "reports" ? "secondary" : "ghost"} className="w-full justify-start gap-3" onClick={() => setActiveTab("reports")}>
              <FileText className="h-4 w-4" /> Reports
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => setShowROICalculator(true)}>
              <Calculator className="h-4 w-4" /> ROI Calculator
            </Button>
          </div>

          <div className="p-3">
            <div className="rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Rocket className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Pro Tips</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Gunakan AI Recommendations untuk meningkatkan ROAS hingga 40%!
              </p>
            </div>
          </div>
        </ScrollArea>
      </aside>

      {/* Main Content */}
      <div className={cn("transition-all duration-300", sidebarOpen ? "lg:pl-64" : "")}>
        {/* Header */}
        <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-16 items-center gap-4 px-4 lg:px-6">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex-1 flex items-center gap-4">
              <Select value={selectedAccount.id} onValueChange={(val) => {
                const acc = mockAdAccounts.find(a => a.id === val);
                if (acc) setSelectedAccount(acc);
              }}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select Account" />
                </SelectTrigger>
                <SelectContent>
                  {mockAdAccounts.map(acc => (
                    <SelectItem key={acc.id} value={acc.id}>
                      <div className="flex items-center gap-2">
                        <span className={cn("h-2 w-2 rounded-full", acc.status === "active" ? "bg-green-500" : "bg-yellow-500")} />
                        {acc.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Currency Selector */}
              <Select value={selectedCurrency} onValueChange={setSelectedCurrency}>
                <SelectTrigger className="w-[100px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="IDR">IDR</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="SGD">SGD</SelectItem>
                </SelectContent>
              </Select>

              <div className="relative flex-1 max-w-md hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search campaigns, audiences, reports..." className="pl-9" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    {alerts.filter(a => !a.isRead).length > 0 && (
                      <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-[10px] font-bold text-white flex items-center justify-center">
                        {alerts.filter(a => !a.isRead).length}
                      </span>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80">
                  <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <ScrollArea className="h-64">
                    {alerts.map(alert => (
                      <div key={alert.id} className={cn("p-3 border-b cursor-pointer hover:bg-muted/50", !alert.isRead && "bg-muted/30")}>
                        <div className="flex items-start gap-3">
                          {alert.severity === "warning" && <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />}
                          {alert.severity === "info" && <Bell className="h-4 w-4 text-blue-500 mt-0.5" />}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium">{alert.title}</p>
                            <p className="text-xs text-muted-foreground truncate">{alert.message}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </ScrollArea>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="ghost" size="icon" onClick={toggleTheme}>
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              <Button variant="ghost" size="icon" onClick={() => setShowChat(!showChat)}>
                <MessageSquare className="h-5 w-5" />
              </Button>

              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 lg:p-6 pb-20">
          <AnimatePresence mode="wait">
            {/* Dashboard Tab */}
            {activeTab === "dashboard" && (
              <motion.div key="dashboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">Monitor performa iklan Anda</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select defaultValue="7d">
                      <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="today">Hari Ini</SelectItem>
                        <SelectItem value="7d">7 Hari</SelectItem>
                        <SelectItem value="30d">30 Hari</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button onClick={() => setShowNewCampaign(true)}><Plus className="h-4 w-4 mr-2" />Campaign Baru</Button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <StatCard title="Total Spent" value={formatCurrency(convertCurrency(totalSpent, "USD", selectedCurrency), selectedCurrency)} change={12.5} changeType="up" icon={DollarSign} />
                  <StatCard title="Total Revenue" value={formatCurrency(convertCurrency(totalRevenue, "USD", selectedCurrency), selectedCurrency)} change={23.8} changeType="up" icon={TrendingUp} />
                  <StatCard title="Average ROAS" value={avgROAS.toFixed(2) + "x"} change={8.2} changeType="up" icon={Target} />
                  <StatCard title="Conversions" value={formatNumber(totalConversions)} change={15.3} changeType="up" icon={ShoppingCart} />
                </div>

                {/* AI Recommendations Preview */}
                <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5 text-primary" />
                      AI Recommendations
                    </CardTitle>
                    <CardDescription>Rekomendasi otomatis untuk optimasi campaign Anda</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3">
                      {mockAIRecommendations.slice(0, 3).map(rec => (
                        <div key={rec.id} className="flex items-center justify-between p-3 rounded-lg bg-background/50 border">
                          <div className="flex items-center gap-3">
                            <div className={cn("p-2 rounded-lg", getImpactColor(rec.impact))}>
                              {rec.type === "budget_optimization" && <DollarSign className="h-4 w-4" />}
                              {rec.type === "targeting" && <Users className="h-4 w-4" />}
                              {rec.type === "creative" && <ImageIcon className="h-4 w-4" />}
                              {rec.type === "bidding" && <Gauge className="h-4 w-4" />}
                              {rec.type === "pause" && <Pause className="h-4 w-4" />}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{rec.title}</p>
                              <p className="text-xs text-muted-foreground">{rec.potentialRevenue && `+${formatCurrency(rec.potentialRevenue)} potential`}</p>
                            </div>
                          </div>
                          <Button size="sm" onClick={() => setActiveTab("ai")}>View</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Performance Charts */}
                <div className="grid gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><Activity className="h-5 w-5" />Performance Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={performanceData}>
                            <defs>
                              <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="oklch(0.55 0.22 250)" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="oklch(0.55 0.22 250)" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="oklch(0.65 0.18 145)" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="oklch(0.65 0.18 145)" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                            <XAxis dataKey="date" className="text-xs" />
                            <YAxis className="text-xs" />
                            <Tooltip />
                            <Area type="monotone" dataKey="spent" stroke="oklch(0.55 0.22 250)" fill="url(#colorSpent)" strokeWidth={2} />
                            <Area type="monotone" dataKey="revenue" stroke="oklch(0.65 0.18 145)" fill="url(#colorRevenue)" strokeWidth={2} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2"><PieChart className="h-5 w-5" />Campaign by Objective</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsPie>
                            <Pie data={objectiveData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                              {objectiveData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
                            </Pie>
                            <Legend />
                            <Tooltip />
                          </RechartsPie>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
                      <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setShowNewCampaign(true)}>
                        <Plus className="h-5 w-5" />
                        <span className="text-xs">New Campaign</span>
                      </Button>
                      <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setActiveTab("targeting")}>
                        <Sliders className="h-5 w-5" />
                        <span className="text-xs">Build Audience</span>
                      </Button>
                      <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setActiveTab("copy")}>
                        <Sparkles className="h-5 w-5" />
                        <span className="text-xs">Generate Copy</span>
                      </Button>
                      <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setActiveTab("competitors")}>
                        <Eye className="h-5 w-5" />
                        <span className="text-xs">Competitor Spy</span>
                      </Button>
                      <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setShowROICalculator(true)}>
                        <Calculator className="h-5 w-5" />
                        <span className="text-xs">ROI Calc</span>
                      </Button>
                      <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setActiveTab("seasonal")}>
                        <Gift className="h-5 w-5" />
                        <span className="text-xs">Seasonal</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* AI Recommendations Tab */}
            {activeTab === "ai" && (
              <motion.div key="ai" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Brain className="h-7 w-7 text-primary" />
                      AI Recommendations
                    </h1>
                    <p className="text-muted-foreground">Rekomendasi otomatis berdasarkan analisis AI</p>
                  </div>
                  <Button variant="outline"><RefreshCw className="h-4 w-4 mr-2" />Refresh Analysis</Button>
                </div>

                <div className="grid gap-4">
                  {mockAIRecommendations.map(rec => (
                    <Card key={rec.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className={cn("p-3 rounded-xl", getImpactColor(rec.impact))}>
                              {rec.type === "budget_optimization" && <DollarSign className="h-6 w-6" />}
                              {rec.type === "targeting" && <Users className="h-6 w-6" />}
                              {rec.type === "creative" && <ImageIcon className="h-6 w-6" />}
                              {rec.type === "bidding" && <Gauge className="h-6 w-6" />}
                              {rec.type === "pause" && <Pause className="h-6 w-6" />}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold">{rec.title}</h3>
                                <Badge variant="outline" className={cn("text-xs", getImpactColor(rec.impact))}>{rec.impact} impact</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                              <div className="flex items-center gap-4">
                                {rec.potentialRevenue && (
                                  <div className="flex items-center gap-1 text-green-500">
                                    <TrendingUp className="h-4 w-4" />
                                    <span className="text-sm font-medium">+{formatCurrency(rec.potentialRevenue)}/day potential</span>
                                  </div>
                                )}
                                {rec.potentialSavings && (
                                  <div className="flex items-center gap-1 text-blue-500">
                                    <PiggyBank className="h-4 w-4" />
                                    <span className="text-sm font-medium">Save {formatCurrency(rec.potentialSavings)}/day</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm">Dismiss</Button>
                            <Button size="sm" onClick={() => applyRecommendation(rec.id)}>Apply</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Targeting Builder Tab */}
            {activeTab === "targeting" && (
              <motion.div key="targeting" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Sliders className="h-7 w-7 text-primary" />
                      Targeting Builder
                    </h1>
                    <p className="text-muted-foreground">Buat audience targeting yang optimal</p>
                  </div>
                  <Button onClick={() => setShowTargetingBuilder(true)}><Plus className="h-4 w-4 mr-2" />New Audience</Button>
                </div>

                {/* Saved Audiences */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {mockTargetingAudiences.map(audience => (
                    <Card key={audience.id} className="hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{audience.name}</CardTitle>
                          <Badge variant="outline">{audience.type}</Badge>
                        </div>
                        <CardDescription>{formatNumber(audience.size)} potential reach</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Age Range</span>
                            <span className="font-medium">{audience.ageMin} - {audience.ageMax}</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">Gender</span>
                            <span className="font-medium">{audience.genders.join(", ")}</span>
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Interests</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {audience.interests.slice(0, 3).map((interest, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">{interest}</Badge>
                              ))}
                              {audience.interests.length > 3 && <Badge variant="secondary" className="text-xs">+{audience.interests.length - 3}</Badge>}
                            </div>
                          </div>
                        </div>
                        <Separator className="my-4" />
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm" className="flex-1"><Edit3 className="h-3 w-3 mr-1" />Edit</Button>
                          <Button variant="outline" size="sm" className="flex-1"><Copy className="h-3 w-3 mr-1" />Duplicate</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Targeting Builder Form */}
                <Card>
                  <CardHeader>
                    <CardTitle>Create New Audience</CardTitle>
                    <CardDescription>Define your target audience parameters</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Audience Name</Label>
                        <Input placeholder="e.g., Male Urban Professionals" value={targetingBuilder.name} onChange={e => setTargetingBuilder({...targetingBuilder, name: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label>Estimated Reach</Label>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-10 rounded-md bg-muted flex items-center px-3">
                            <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span className="font-medium">{formatNumber(Math.floor(Math.random() * 5000000) + 500000)}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label>Age Range: {targetingBuilder.ageMin} - {targetingBuilder.ageMax}</Label>
                        <Slider value={[targetingBuilder.ageMin, targetingBuilder.ageMax]} onValueChange={([min, max]) => setTargetingBuilder({...targetingBuilder, ageMin: min, ageMax: max})} min={18} max={65} step={1} />
                      </div>
                      <div className="space-y-2">
                        <Label>Gender</Label>
                        <Select onValueChange={(val) => setTargetingBuilder({...targetingBuilder, genders: [val]})}>
                          <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All</SelectItem>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Locations</Label>
                      <div className="flex flex-wrap gap-2">
                        {["Jakarta", "Surabaya", "Bandung", "Bekasi", "Tangerang"].map(loc => (
                          <Button key={loc} variant={targetingBuilder.locations.includes(loc) ? "default" : "outline"} size="sm" onClick={() => {
                            const locations = targetingBuilder.locations.includes(loc) 
                              ? targetingBuilder.locations.filter(l => l !== loc)
                              : [...targetingBuilder.locations, loc];
                            setTargetingBuilder({...targetingBuilder, locations});
                          }}>{loc}</Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Interests</Label>
                      <div className="flex flex-wrap gap-2">
                        {["Technology", "Business", "Shopping", "Fashion", "Sports", "Travel", "Food", "Entertainment", "Education", "Health"].map(interest => (
                          <Button key={interest} variant={targetingBuilder.interests.includes(interest) ? "default" : "outline"} size="sm" onClick={() => {
                            const interests = targetingBuilder.interests.includes(interest)
                              ? targetingBuilder.interests.filter(i => i !== interest)
                              : [...targetingBuilder.interests, interest];
                            setTargetingBuilder({...targetingBuilder, interests});
                          }}>{interest}</Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Behaviors</Label>
                      <div className="flex flex-wrap gap-2">
                        {["Engaged Shoppers", "Online Shoppers", "Small Business Owners", "Frequent Travelers", "Mobile Purchasers"].map(behavior => (
                          <Button key={behavior} variant={targetingBuilder.behaviors.includes(behavior) ? "default" : "outline"} size="sm" onClick={() => {
                            const behaviors = targetingBuilder.behaviors.includes(behavior)
                              ? targetingBuilder.behaviors.filter(b => b !== behavior)
                              : [...targetingBuilder.behaviors, behavior];
                            setTargetingBuilder({...targetingBuilder, behaviors});
                          }}>{behavior}</Button>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancel</Button>
                      <Button onClick={() => toast.success("Audience berhasil disimpan!")}>Save Audience</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Ad Copy Generator Tab */}
            {activeTab === "copy" && (
              <motion.div key="copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Sparkles className="h-7 w-7 text-primary" />
                      Ad Copy Generator
                    </h1>
                    <p className="text-muted-foreground">Generate ad copy dengan AI</p>
                  </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Input Parameters</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Product/Service Name</Label>
                        <Input placeholder="e.g., Smartphone Samsung Galaxy S24" value={copyGenerator.product} onChange={e => setCopyGenerator({...copyGenerator, product: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label>Target Audience</Label>
                        <Input placeholder="e.g., Pria dewasa urban 25-45 tahun" value={copyGenerator.targetAudience} onChange={e => setCopyGenerator({...copyGenerator, targetAudience: e.target.value})} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Tone</Label>
                          <Select value={copyGenerator.tone} onValueChange={(val) => setCopyGenerator({...copyGenerator, tone: val})}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="professional">Professional</SelectItem>
                              <SelectItem value="casual">Casual</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                              <SelectItem value="friendly">Friendly</SelectItem>
                              <SelectItem value="luxurious">Luxurious</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Style</Label>
                          <Select value={copyGenerator.style} onValueChange={(val) => setCopyGenerator({...copyGenerator, style: val})}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="benefit">Benefit-Focused</SelectItem>
                              <SelectItem value="feature">Feature-Focused</SelectItem>
                              <SelectItem value="story">Storytelling</SelectItem>
                              <SelectItem value="question">Question-Based</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <Button className="w-full" onClick={generateAdCopy} disabled={!copyGenerator.product || !copyGenerator.targetAudience}>
                        <Sparkles className="h-4 w-4 mr-2" />Generate Copy
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Generated Copy</CardTitle>
                      <CardDescription>Pilih varian terbaik untuk campaign Anda</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {generatedCopy ? (
                        <div className="space-y-6">
                          <div>
                            <Label className="mb-2 block">Headlines</Label>
                            <div className="space-y-2">
                              {generatedCopy.headlines.map((headline, i) => (
                                <div key={i} className="p-3 rounded-lg border bg-muted/50 hover:bg-muted cursor-pointer" onClick={() => toast.success("Headline selected!")}>
                                  <p className="font-medium">{headline}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <Label className="mb-2 block">Descriptions</Label>
                            <div className="space-y-2">
                              {generatedCopy.descriptions.map((desc, i) => (
                                <div key={i} className="p-3 rounded-lg border bg-muted/50 hover:bg-muted cursor-pointer">
                                  <p className="text-sm">{desc}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <Label className="mb-2 block">Call to Actions</Label>
                            <div className="flex flex-wrap gap-2">
                              {generatedCopy.callToActions.map((cta, i) => (
                                <Badge key={i} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">{cta}</Badge>
                              ))}
                            </div>
                          </div>
                          <Button className="w-full"><Copy className="h-4 w-4 mr-2" />Copy All to Clipboard</Button>
                        </div>
                      ) : (
                        <div className="h-[300px] flex items-center justify-center border-2 border-dashed rounded-lg">
                          <div className="text-center">
                            <Sparkles className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                            <p className="text-muted-foreground">Generated copy akan muncul di sini</p>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}

            {/* Conversion Funnel Tab */}
            {activeTab === "funnel" && (
              <motion.div key="funnel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Layers className="h-7 w-7 text-primary" />
                      Conversion Funnel
                    </h1>
                    <p className="text-muted-foreground">Track perjalanan user dari impression hingga purchase</p>
                  </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Funnel Visualization</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <FunnelChart>
                            <Tooltip />
                            <Funnel dataKey="count" data={mockFunnelData} isAnimationActive>
                              <LabelList position="right" fill="#000" stroke="none" dataKey="stage" />
                              {mockFunnelData.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={oklch(0.55 - index * 0.08, 0.22, 250)} />
                              ))}
                            </Funnel>
                          </FunnelChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Funnel Metrics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {mockFunnelData.map((stage, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{stage.stage}</span>
                              <span className="text-muted-foreground">{formatNumber(stage.count)}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Progress value={100 - stage.dropoff} className="flex-1" />
                              <span className={cn("text-sm font-medium", stage.dropoff > 50 ? "text-red-500" : "text-green-500")}>
                                {stage.dropoff > 0 ? `-${stage.dropoff.toFixed(1)}%` : "Start"}
                              </span>
                            </div>
                            {stage.value > 0 && (
                              <p className="text-xs text-muted-foreground">Value: {formatCurrency(stage.value)}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Funnel Optimization Tips</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="p-4 rounded-lg bg-red-500/5 border border-red-500/20">
                        <AlertTriangle className="h-5 w-5 text-red-500 mb-2" />
                        <h4 className="font-medium mb-1">High Drop-off: Click → Add to Cart</h4>
                        <p className="text-sm text-muted-foreground">87.2% users leave after clicking. Consider improving landing page experience.</p>
                      </div>
                      <div className="p-4 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
                        <AlertTriangle className="h-5 w-5 text-yellow-500 mb-2" />
                        <h4 className="font-medium mb-1">Cart Abandonment: Add to Cart → Checkout</h4>
                        <p className="text-sm text-muted-foreground">43.75% drop-off. Add retargeting ads for cart abandoners.</p>
                      </div>
                      <div className="p-4 rounded-lg bg-green-500/5 border border-green-500/20">
                        <CheckCircle2 className="h-5 w-5 text-green-500 mb-2" />
                        <h4 className="font-medium mb-1">Good: Checkout → Purchase</h4>
                        <p className="text-sm text-muted-foreground">25% conversion from checkout. Above average for ecommerce!</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Budget Pacing Tab */}
            {activeTab === "pacing" && (
              <motion.div key="pacing" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Gauge className="h-7 w-7 text-primary" />
                      Budget Pacing Simulator
                    </h1>
                    <p className="text-muted-foreground">Monitor dan optimalkan penggunaan budget</p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Total Budget</span>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <p className="text-2xl font-bold">{formatCurrency(budgetPacing.totalBudget)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Spent to Date</span>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <p className="text-2xl font-bold">{formatCurrency(budgetPacing.spentToDate)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Remaining</span>
                        <PiggyBank className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <p className="text-2xl font-bold text-green-500">{formatCurrency(budgetPacing.totalBudget - budgetPacing.spentToDate)}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Days Left</span>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <p className="text-2xl font-bold">{budgetPacing.daysRemaining} days</p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Budget Pacing Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={cn("text-lg font-semibold", pacingStatus === "over" ? "text-red-500" : pacingStatus === "under" ? "text-yellow-500" : "text-green-500")}>
                          {pacingStatus === "over" ? "Over Pacing" : pacingStatus === "under" ? "Under Pacing" : "On Track"}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {pacingStatus === "over" && "Budget Anda akan habis sebelum periode berakhir. Kurangi daily budget."}
                          {pacingStatus === "under" && "Budget Anda tidak akan terpakai sepenuhnya. Tingkatkan daily budget."}
                          {pacingStatus === "on_track" && "Budget pacing Anda optimal!"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold">{pacingPercent.toFixed(1)}%</p>
                        <p className="text-sm text-muted-foreground">Budget Used</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{formatCurrency(budgetPacing.spentToDate)} / {formatCurrency(budgetPacing.totalBudget)}</span>
                      </div>
                      <Progress value={pacingPercent} className="h-4" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Start</span>
                        <span>Expected: {expectedPercent.toFixed(1)}%</span>
                        <span>End</span>
                      </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="p-4 rounded-lg bg-muted">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">Daily Budget</span>
                          <span className="font-bold">{formatCurrency(budgetPacing.dailyBudget)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Actual Daily Spend</span>
                          <span className="font-bold">{formatCurrency(budgetPacing.spentToDate / (15 - budgetPacing.daysRemaining))}</span>
                        </div>
                      </div>
                      <div className="p-4 rounded-lg bg-muted">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm">Projected Spend</span>
                          <span className="font-bold">{formatCurrency(budgetPacing.spentToDate + (budgetPacing.spentToDate / (15 - budgetPacing.daysRemaining)) * budgetPacing.daysRemaining)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Projected Remaining</span>
                          <span className="font-bold text-green-500">{formatCurrency(budgetPacing.totalBudget - budgetPacing.spentToDate - (budgetPacing.spentToDate / (15 - budgetPacing.daysRemaining)) * budgetPacing.daysRemaining)}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Placement Optimizer Tab */}
            {activeTab === "placement" && (
              <motion.div key="placement" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Monitor className="h-7 w-7 text-primary" />
                      Placement Optimizer
                    </h1>
                    <p className="text-muted-foreground">Analisis performa per placement</p>
                  </div>
                </div>

                <div className="grid gap-4">
                  {mockPlacementData.map(placement => (
                    <Card key={placement.placement} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center",
                              placement.platform === "facebook" && "bg-blue-500/10",
                              placement.platform === "instagram" && "bg-pink-500/10",
                              placement.platform === "audience_network" && "bg-green-500/10"
                            )}>
                              {placement.platform === "facebook" && <Facebook className="h-6 w-6 text-blue-500" />}
                              {placement.platform === "instagram" && <Camera className="h-6 w-6 text-pink-500" />}
                              {placement.platform === "audience_network" && <Globe className="h-6 w-6 text-green-500" />}
                            </div>
                            <div>
                              <h3 className="font-semibold">{placement.placement}</h3>
                              <p className="text-sm text-muted-foreground">{formatNumber(placement.impressions)} impressions</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-5 gap-6 text-center">
                            <div>
                              <p className="text-xs text-muted-foreground">Clicks</p>
                              <p className="font-bold">{formatNumber(placement.clicks)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">CTR</p>
                              <p className="font-bold">{placement.ctr.toFixed(2)}%</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">CPC</p>
                              <p className="font-bold">{formatCurrency(placement.cpc)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Conversions</p>
                              <p className="font-bold">{placement.conversions}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">ROAS</p>
                              <p className={cn("font-bold", placement.roas >= 3 ? "text-green-500" : placement.roas >= 2 ? "text-yellow-500" : "text-red-500")}>
                                {placement.roas.toFixed(2)}x
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {placement.roas >= 3 ? (
                              <Badge className="bg-green-500">Recommended</Badge>
                            ) : placement.roas < 2 ? (
                              <Button variant="outline" size="sm"><Pause className="h-3 w-3 mr-1" />Pause</Button>
                            ) : (
                              <Badge variant="secondary">Average</Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Competitor Analysis Tab */}
            {activeTab === "competitors" && (
              <motion.div key="competitors" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Eye className="h-7 w-7 text-primary" />
                      Competitor Analysis
                    </h1>
                    <p className="text-muted-foreground">Pantau strategi iklan kompetitor</p>
                  </div>
                  <Button onClick={() => setShowCompetitorModal(true)}><Plus className="h-4 w-4 mr-2" />Add Competitor</Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {mockCompetitors.map(comp => (
                    <Card key={comp.id} className="hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{comp.name}</CardTitle>
                          <ExternalLink className="h-4 w-4 text-muted-foreground cursor-pointer" />
                        </div>
                        <CardDescription>{comp.domain}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground">Est. Budget</p>
                            <p className="font-bold">{formatCurrency(comp.estimatedBudget || 0)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Est. Reach</p>
                            <p className="font-bold">{formatNumber(comp.estimatedReach || 0)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Avg CTR</p>
                            <p className="font-bold">{comp.avgCTR?.toFixed(2)}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Avg CPC</p>
                            <p className="font-bold">{formatCurrency(comp.avgCPC || 0)}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-2">Top Keywords</p>
                          <div className="flex flex-wrap gap-1">
                            {comp.topKeywords.map((kw, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">{kw}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">{comp.adCount} active ads</span>
                          <Button variant="outline" size="sm"><Eye className="h-3 w-3 mr-1" />View Ads</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Pixel Events Tab */}
            {activeTab === "pixel" && (
              <motion.div key="pixel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Code className="h-7 w-7 text-primary" />
                      Pixel Events
                    </h1>
                    <p className="text-muted-foreground">Manage Facebook Pixel events</p>
                  </div>
                  <Button onClick={() => setShowPixelSetup(true)}><Plus className="h-4 w-4 mr-2" />Setup Event</Button>
                </div>

                <div className="grid gap-4">
                  {["Top of Funnel", "Middle of Funnel", "Bottom of Funnel"].map(category => (
                    <Card key={category}>
                      <CardHeader>
                        <CardTitle className="text-lg">{category}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-3">
                          {mockPixelEvents.filter(e => e.eventCategory === category.toLowerCase().replace(/ /g, "_")).map(event => (
                            <div key={event.id} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
                              <div className="flex items-center gap-3">
                                <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center",
                                  event.eventCategory === "top_of_funnel" && "bg-blue-500/10",
                                  event.eventCategory === "middle_of_funnel" && "bg-yellow-500/10",
                                  event.eventCategory === "bottom_of_funnel" && "bg-green-500/10"
                                )}>
                                  <Activity className="h-4 w-4" />
                                </div>
                                <div>
                                  <p className="font-medium">{event.eventName}</p>
                                  <p className="text-xs text-muted-foreground">{formatNumber(event.eventCount)} events</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                {event.eventValue > 0 && (
                                  <span className="text-sm font-medium text-green-500">{formatCurrency(event.eventValue)}</span>
                                )}
                                <Switch checked={event.isActive} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Lookalike Audience Tab */}
            {activeTab === "lookalike" && (
              <motion.div key="lookalike" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <UserPlus className="h-7 w-7 text-primary" />
                      Lookalike Builder
                    </h1>
                    <p className="text-muted-foreground">Create lookalike audiences dari source terbaik</p>
                  </div>
                  <Button onClick={() => setShowLookalikeBuilder(true)}><Plus className="h-4 w-4 mr-2" />Create Lookalike</Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {mockLookalikeAudiences.map(audience => (
                    <Card key={audience.id} className="hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{audience.name}</CardTitle>
                          <Badge variant="outline" className={getStatusColor(audience.status)}>{audience.status}</Badge>
                        </div>
                        <CardDescription>Source: {audience.sourceType.replace("_", " ")}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground">Similarity</p>
                            <p className="font-bold">{audience.similarity}%</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Est. Size</p>
                            <p className="font-bold">{formatNumber(audience.estimatedSize || 0)}</p>
                          </div>
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Quality Score</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Progress value={100 - audience.similarity * 10} className="flex-1" />
                            <span className="text-sm font-medium">{100 - audience.similarity * 10}%</span>
                          </div>
                        </div>
                        <Button variant="outline" className="w-full"><Target className="h-4 w-4 mr-2" />Use in Campaign</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Seasonal Templates Tab */}
            {activeTab === "seasonal" && (
              <motion.div key="seasonal" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                      <Gift className="h-7 w-7 text-primary" />
                      Seasonal Templates
                    </h1>
                    <p className="text-muted-foreground">Template campaign siap pakai untuk event besar</p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {mockSeasonalTemplates.map(template => (
                    <Card key={template.id} className="hover:shadow-md transition-shadow overflow-hidden">
                      <div className={cn("h-2",
                        template.event === "lebaran" && "bg-gradient-to-r from-green-400 to-green-600",
                        template.event === "harbolnas" && "bg-gradient-to-r from-red-400 to-red-600",
                        template.event === "valentine" && "bg-gradient-to-r from-pink-400 to-pink-600",
                        template.event === "independence" && "bg-gradient-to-r from-red-500 to-white",
                        template.event === "new_year" && "bg-gradient-to-r from-blue-400 to-purple-600"
                      )} />
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{template.name}</CardTitle>
                          <Gift className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <CardDescription>{template.industry} • {template.objective}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Suggested Budget</p>
                          <p className="font-bold">{formatCurrency(template.suggestedBudget.min)} - {formatCurrency(template.suggestedBudget.max)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Creative Themes</p>
                          <div className="flex flex-wrap gap-1">
                            {template.creativeThemes.slice(0, 2).map((theme, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">{theme}</Badge>
                            ))}
                            {template.creativeThemes.length > 2 && <Badge variant="secondary" className="text-xs">+{template.creativeThemes.length - 2}</Badge>}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{template.timeline}</span>
                        </div>
                        <Button className="w-full"><Rocket className="h-4 w-4 mr-2" />Use Template</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Website Builder Tab */}
            {activeTab === "website" && (
              <motion.div key="website" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                {!isEditingWebsite ? (
                  <>
                    <div className="flex items-center justify-between">
                      <div>
                        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                          <Layout className="h-7 w-7 text-primary" />
                          Website Builder
                        </h1>
                        <p className="text-muted-foreground">Buat dan edit landing page dengan integrasi Pixel Events</p>
                      </div>
                      <Button onClick={() => setShowNewWebsite(true)}><Plus className="h-4 w-4 mr-2" />New Website</Button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {websites.map(site => (
                        <Card key={site.id} className="hover:shadow-md transition-shadow cursor-pointer group">
                          <div className="h-32 bg-gradient-to-br from-primary/20 to-primary/5 relative">
                            <div className="absolute top-2 right-2">
                              <Badge variant={site.status === "published" ? "default" : "secondary"}>{site.status}</Badge>
                            </div>
                            <div className="absolute bottom-2 left-2 right-2">
                              <div className="flex items-center gap-2">
                                <div className="h-4 w-4 rounded" style={{ backgroundColor: site.primaryColor }} />
                                <div className="h-4 w-4 rounded" style={{ backgroundColor: site.secondaryColor }} />
                              </div>
                            </div>
                          </div>
                          <CardHeader>
                            <CardTitle className="text-lg">{site.name}</CardTitle>
                            <CardDescription>{site.description || "No description"}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                              <span>{site.pages.length} page(s)</span>
                              <span>{site.subdomain}.adsmanager.pro</span>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" className="flex-1" onClick={() => {
                                setSelectedWebsite(site);
                                setIsEditingWebsite(true);
                              }}><Edit3 className="h-4 w-4 mr-1" />Edit</Button>
                              <Button variant="outline" size="icon"><Eye className="h-4 w-4" /></Button>
                              <Button variant="outline" size="icon" onClick={() => setShowCodeExport(true)}><Code className="h-4 w-4" /></Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Website Templates */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Start from Template</CardTitle>
                        <CardDescription>Pilih template untuk memulai dengan cepat</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                          {[
                            { name: "E-commerce Landing", category: "ecommerce", color: "#3B82F6", features: ["Hero Section", "Product Grid", "CTA Buttons", "Footer"] },
                            { name: "Lead Generation", category: "leadgen", color: "#10B981", features: ["Hero with Form", "Features", "Testimonials", "Contact Form"] },
                            { name: "Promo Page", category: "promo", color: "#F59E0B", features: ["Countdown Timer", "Product Showcase", "Discount Banner", "Buy Button"] },
                          ].map((template, i) => (
                            <div key={i} className="p-4 rounded-lg border hover:border-primary/50 cursor-pointer transition-colors">
                              <div className="h-20 rounded mb-3" style={{ backgroundColor: template.color + "20" }} />
                              <h4 className="font-medium">{template.name}</h4>
                              <p className="text-xs text-muted-foreground mb-2">{template.category}</p>
                              <div className="flex flex-wrap gap-1">
                                {template.features.map((f, j) => (
                                  <Badge key={j} variant="secondary" className="text-xs">{f}</Badge>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  /* Website Editor */
                  <div className="h-[calc(100vh-12rem)] flex">
                    {/* Left Sidebar - Component Library */}
                    <div className="w-64 border-r bg-muted/30 flex flex-col">
                      <div className="p-3 border-b bg-background">
                        <h3 className="font-medium text-sm">Components</h3>
                      </div>
                      <ScrollArea className="flex-1">
                        <div className="p-3 space-y-4">
                          {["layout", "content", "commerce", "form", "cta"].map(category => (
                            <div key={category}>
                              <p className="text-xs font-medium text-muted-foreground uppercase mb-2">{category}</p>
                              <div className="space-y-1">
                                {componentLibrary.filter(c => c.category === category).map(comp => (
                                  <div
                                    key={comp.type}
                                    className="flex items-center gap-2 p-2 rounded hover:bg-background cursor-pointer group"
                                    draggable
                                    onDragStart={(e) => {
                                      e.dataTransfer.setData("componentType", comp.type);
                                    }}
                                  >
                                    <comp.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                                    <span className="text-sm">{comp.name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>

                    {/* Main Canvas */}
                    <div className="flex-1 flex flex-col">
                      {/* Toolbar */}
                      <div className="h-12 border-b bg-background flex items-center justify-between px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setIsEditingWebsite(false)}>
                            <X className="h-4 w-4 mr-1" />Back
                          </Button>
                          <Separator orientation="vertical" className="h-6" />
                          <span className="font-medium">{selectedWebsite?.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => setPreviewMode(!previewMode)}>
                            {previewMode ? <Edit3 className="h-4 w-4 mr-1" /> : <Eye className="h-4 w-4 mr-1" />}
                            {previewMode ? "Edit" : "Preview"}
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => setShowCodeExport(true)}>
                            <Code className="h-4 w-4 mr-1" />Export
                          </Button>
                          <Button size="sm"><Save className="h-4 w-4 mr-1" />Publish</Button>
                        </div>
                      </div>

                      {/* Canvas Area */}
                      <div className="flex-1 bg-muted/50 p-8 overflow-auto">
                        <div 
                          className="max-w-4xl mx-auto bg-background min-h-full rounded-lg shadow-lg"
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => {
                            e.preventDefault();
                            const componentType = e.dataTransfer.getData("componentType");
                            if (componentType) {
                              const newComponent: WebsiteComponent = {
                                id: Date.now().toString(),
                                type: componentType,
                                category: componentLibrary.find(c => c.type === componentType)?.category || "content",
                                order: canvasComponents.length,
                                content: {},
                                styles: {},
                                pixelEvents: []
                              };
                              setCanvasComponents([...canvasComponents, newComponent]);
                              toast.success(`${componentType} added to canvas`);
                            }
                          }}
                        >
                          {canvasComponents.length === 0 ? (
                            <div className="h-[600px] flex items-center justify-center border-2 border-dashed rounded-lg">
                              <div className="text-center">
                                <Layout className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                                <p className="font-medium">Drag components here</p>
                                <p className="text-sm text-muted-foreground">or double-click a component to add</p>
                              </div>
                            </div>
                          ) : (
                            <div className="p-4 space-y-2">
                              {canvasComponents.map((comp, index) => (
                                <div
                                  key={comp.id}
                                  className={cn(
                                    "border-2 border-dashed rounded-lg p-4 min-h-[100px] cursor-pointer transition-colors",
                                    selectedComponent?.id === comp.id ? "border-primary bg-primary/5" : "border-transparent hover:border-muted-foreground/30"
                                  )}
                                  onClick={() => setSelectedComponent(comp)}
                                >
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                      <GripVertical className="h-4 w-4 text-muted-foreground" />
                                      <Badge variant="outline">{comp.type}</Badge>
                                      {comp.pixelEvents.length > 0 && (
                                        <Badge variant="secondary" className="bg-green-500/10 text-green-600">
                                          <Code className="h-3 w-3 mr-1" />{comp.pixelEvents.length} pixel(s)
                                        </Badge>
                                      )}
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={(e) => {
                                      e.stopPropagation();
                                      setCanvasComponents(canvasComponents.filter((_, i) => i !== index));
                                    }}>
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    {comp.type === "hero" && "Hero Section - Add your headline and CTA here"}
                                    {comp.type === "text" && "Text Block - Add your content here"}
                                    {comp.type === "image" && "Image - Add your image here"}
                                    {comp.type === "button" && "Button - Add your CTA button here"}
                                    {comp.type === "product_card" && "Product Card - Display product info"}
                                    {comp.type === "contact_form" && "Contact Form - Capture leads"}
                                    {!["hero", "text", "image", "button", "product_card", "contact_form"].includes(comp.type) && `${comp.type} component`}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right Sidebar - Properties Panel */}
                    <div className="w-72 border-l bg-muted/30 flex flex-col">
                      <div className="p-3 border-b bg-background">
                        <h3 className="font-medium text-sm">Properties</h3>
                      </div>
                      <ScrollArea className="flex-1">
                        {selectedComponent ? (
                          <div className="p-3 space-y-4">
                            <div>
                              <Label className="text-xs">Component Type</Label>
                              <p className="font-medium">{selectedComponent.type}</p>
                            </div>

                            <Separator />

                            {/* Pixel Events Section */}
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <Label className="text-xs">Pixel Events</Label>
                                <Button variant="ghost" size="sm" onClick={() => setShowPixelBinding(true)}>
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                              {selectedComponent.pixelEvents.length === 0 ? (
                                <p className="text-xs text-muted-foreground">No pixel events attached. Click + to add.</p>
                              ) : (
                                <div className="space-y-2">
                                  {selectedComponent.pixelEvents.map((event, i) => (
                                    <div key={i} className="p-2 rounded bg-background border text-sm">
                                      <div className="flex items-center justify-between">
                                        <span className="font-medium">{event.eventName}</span>
                                        <Badge variant="outline" className="text-xs">{event.trigger}</Badge>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            <Separator />

                            <div>
                              <Label className="text-xs mb-2 block">Styles</Label>
                              <div className="space-y-2">
                                <div className="grid grid-cols-2 gap-2">
                                  <Button variant="outline" size="sm" className="justify-start">
                                    <MousePointer className="h-3 w-3 mr-1" /> On Click
                                  </Button>
                                  <Button variant="outline" size="sm" className="justify-start">
                                    <Eye className="h-3 w-3 mr-1" /> On View
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 text-center text-sm text-muted-foreground">
                            Select a component to edit its properties
                          </div>
                        )}
                      </ScrollArea>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Campaigns Tab */}
            {activeTab === "campaigns" && (
              <motion.div key="campaigns" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight">Campaigns</h1>
                    <p className="text-muted-foreground">Kelola semua campaign Anda</p>
                  </div>
                  <Button onClick={() => setShowNewCampaign(true)}><Plus className="h-4 w-4 mr-2" />Campaign Baru</Button>
                </div>

                <div className="grid gap-4">
                  {campaigns.map(campaign => (
                    <Card key={campaign.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center",
                              campaign.objective === "CONVERSIONS" && "bg-green-500/10",
                              campaign.objective === "AWARENESS" && "bg-blue-500/10",
                              campaign.objective === "LEADS" && "bg-purple-500/10",
                              campaign.objective === "TRAFFIC" && "bg-orange-500/10"
                            )}>
                              {campaign.objective === "CONVERSIONS" && <ShoppingCart className="h-6 w-6 text-green-500" />}
                              {campaign.objective === "AWARENESS" && <Globe className="h-6 w-6 text-blue-500" />}
                              {campaign.objective === "LEADS" && <Users className="h-6 w-6 text-purple-500" />}
                              {campaign.objective === "TRAFFIC" && <MousePointer className="h-6 w-6 text-orange-500" />}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold">{campaign.name}</h3>
                                <Badge variant="outline" className={cn("text-xs", getStatusColor(campaign.status))}>{campaign.status}</Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{campaign.objective} • {formatCurrency(campaign.budgetAmount)}/{campaign.budgetType}</p>
                            </div>
                          </div>
                          <div className="grid grid-cols-4 gap-6 text-center">
                            <div>
                              <p className="text-xs text-muted-foreground">ROAS</p>
                              <p className="font-bold text-green-500">{campaign.roas.toFixed(2)}x</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">CTR</p>
                              <p className="font-bold">{campaign.ctr.toFixed(2)}%</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Conv.</p>
                              <p className="font-bold">{campaign.conversions}</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Revenue</p>
                              <p className="font-bold text-green-500">{formatCurrency(campaign.revenue)}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" onClick={() => toggleCampaignStatus(campaign.id)}>
                              {campaign.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                            </Button>
                            <Button variant="outline" size="icon"><Edit3 className="h-4 w-4" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Ad Accounts Tab */}
            {activeTab === "accounts" && (
              <motion.div key="accounts" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight">Ad Accounts</h1>
                    <p className="text-muted-foreground">Kelola multiple Facebook Ad Accounts</p>
                  </div>
                  <Button><Plus className="h-4 w-4 mr-2" />Tambah Akun</Button>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {mockAdAccounts.map(account => (
                    <Card key={account.id} className={cn("hover:shadow-md transition-shadow cursor-pointer", selectedAccount.id === account.id && "ring-2 ring-primary")}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                              <Facebook className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-base">{account.name}</CardTitle>
                              <CardDescription>{account.accountId}</CardDescription>
                            </div>
                          </div>
                          <Badge variant="outline" className={cn("text-xs", getStatusColor(account.status))}>{account.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-muted-foreground">Total Spent</p>
                            <p className="font-semibold">{formatCurrency(account.totalSpent, account.currency)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Revenue</p>
                            <p className="font-semibold text-green-500">{formatCurrency(account.totalRevenue, account.currency)}</p>
                          </div>
                        </div>
                        <div className="mt-4">
                          <p className="text-xs text-muted-foreground mb-1">ROAS</p>
                          <p className="text-xl font-bold text-green-500">
                            {account.totalSpent > 0 ? (account.totalRevenue / account.totalSpent).toFixed(2) : "0.00"}x
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Creative Library Tab */}
            {activeTab === "creatives" && (
              <motion.div key="creatives" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight">Creative Library</h1>
                    <p className="text-muted-foreground">Kelola semua ad creative</p>
                  </div>
                  <Button><Plus className="h-4 w-4 mr-2" />Tambah Creative</Button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { id: "1", name: "Summer Sale Banner", type: "image", headline: "Diskon Hingga 70%!", cta: "SHOP_NOW", active: true },
                    { id: "2", name: "Product Demo Video", type: "video", headline: "Lihat Cara Kerjanya", cta: "LEARN_MORE", active: true },
                    { id: "3", name: "Carousel Collection", type: "carousel", headline: "Pilihan Terbaik", cta: "SHOP_NOW", active: false },
                    { id: "4", name: "Ramadhan Special", type: "image", headline: "Promo Spesial Ramadhan", cta: "SHOP_NOW", active: true },
                  ].map(creative => (
                    <Card key={creative.id} className="overflow-hidden hover:shadow-md transition-shadow">
                      <div className="aspect-video bg-muted relative">
                        <div className="absolute top-2 right-2">
                          <Badge variant="secondary" className="text-xs">{creative.type}</Badge>
                        </div>
                        <div className="absolute bottom-2 left-2">
                          <Badge variant={creative.active ? "default" : "secondary"} className="text-xs">{creative.active ? "Active" : "Inactive"}</Badge>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-medium truncate">{creative.name}</h3>
                        <p className="text-sm text-muted-foreground truncate">{creative.headline}</p>
                        <div className="flex items-center justify-between mt-3">
                          <Badge variant="outline" className="text-xs">{creative.cta}</Badge>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8"><Edit3 className="h-3 w-3" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8"><Trash2 className="h-3 w-3" /></Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Automation Rules Tab */}
            {activeTab === "automation" && (
              <motion.div key="automation" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight">Automation Rules</h1>
                    <p className="text-muted-foreground">Aturan otomatis untuk optimasi</p>
                  </div>
                  <Button><Plus className="h-4 w-4 mr-2" />Buat Rule</Button>
                </div>

                <div className="grid gap-4">
                  {[
                    { name: "Pause Low ROAS", trigger: "ROAS < 1.5x for 3 days", action: "Pause campaign", status: "active" },
                    { name: "Scale Winners", trigger: "ROAS > 5x for 2 days", action: "Increase budget by 20%", status: "active" },
                    { name: "Budget Alert", trigger: "Spent > 90% of budget", action: "Send notification", status: "active" },
                    { name: "CPC Optimizer", trigger: "CPC > $1.00 for 1 day", action: "Reduce bid by 10%", status: "paused" },
                  ].map((rule, i) => (
                    <Card key={i} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                              <Zap className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-medium">{rule.name}</h3>
                              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                                <span>Trigger: {rule.trigger}</span>
                                <span>→</span>
                                <span>Action: {rule.action}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={rule.status === "active" ? "default" : "secondary"}>{rule.status}</Badge>
                            <Switch checked={rule.status === "active"} />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Reports Tab */}
            {activeTab === "reports" && (
              <motion.div key="reports" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight">Reports</h1>
                    <p className="text-muted-foreground">Laporan performa dan analytics</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline"><Download className="h-4 w-4 mr-2" />Export PDF</Button>
                    <Button onClick={() => setShowReportScheduler(true)}><Calendar className="h-4 w-4 mr-2" />Schedule Report</Button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <StatCard title="Total Spent" value={formatCurrency(totalSpent)} icon={DollarSign} />
                  <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} icon={TrendingUp} />
                  <StatCard title="Net Profit" value={formatCurrency(totalRevenue - totalSpent)} icon={PiggyBank} />
                  <StatCard title="ROI" value={((totalRevenue - totalSpent) / totalSpent * 100).toFixed(1) + "%"} icon={Percent} />
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[400px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={performanceData}>
                          <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                          <XAxis dataKey="date" />
                          <YAxis />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="conversions" name="Conversions" fill="oklch(0.55 0.22 250)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="border-t py-4 px-6 text-center text-sm text-muted-foreground bg-background">
          <p>Facebook Ads Manager Pro • Built for advertisers who want results</p>
        </footer>
      </div>

      {/* AI Chat Panel */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="fixed right-0 top-0 h-full w-96 bg-background border-l shadow-xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                <span className="font-semibold">AI Assistant</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setShowChat(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {chatMessages.map(msg => (
                  <div key={msg.id} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
                    <div className={cn("max-w-[80%] rounded-lg p-3", msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted")}>
                      <p className="text-sm whitespace-pre-wrap">{msg.message}</p>
                      <p className="text-xs opacity-60 mt-1">{msg.timestamp.toLocaleTimeString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="p-4 border-t">
              <div className="flex items-center gap-2">
                <Input placeholder="Tanya tentang campaign Anda..." value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyPress={e => e.key === "Enter" && sendChatMessage()} />
                <Button size="icon" onClick={sendChatMessage}><Send className="h-4 w-4" /></Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ROI Calculator Dialog */}
      <Dialog open={showROICalculator} onOpenChange={setShowROICalculator}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2"><Calculator className="h-5 w-5" />ROI Calculator</DialogTitle>
            <DialogDescription>Hitung proyeksi ROI dan profit</DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Budget ($1000)</Label>
                <Slider defaultValue={[1000]} max={10000} step={100} />
              </div>
              <div className="space-y-2">
                <Label>Expected CTR (2.5%)</Label>
                <Slider defaultValue={[2.5]} max={10} step={0.1} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-muted/50">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">Projected Clicks</p>
                  <p className="text-2xl font-bold">2,000</p>
                </CardContent>
              </Card>
              <Card className="bg-muted/50">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">Projected Revenue</p>
                  <p className="text-2xl font-bold text-green-500">$3,000</p>
                </CardContent>
              </Card>
              <Card className="bg-green-500/10 border-green-500/20">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-muted-foreground">ROI</p>
                  <p className="text-2xl font-bold text-green-500">200%</p>
                </CardContent>
              </Card>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowROICalculator(false)}>Close</Button>
            <Button onClick={() => { setShowROICalculator(false); setShowNewCampaign(true); }}>Create Campaign</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Campaign Dialog */}
      <Dialog open={showNewCampaign} onOpenChange={setShowNewCampaign}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Buat Campaign Baru</DialogTitle>
            <DialogDescription>Buat campaign iklan baru</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Nama Campaign</Label>
              <Input placeholder="Contoh: Summer Sale 2024" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Objective</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Pilih objective" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CONVERSIONS">Conversions</SelectItem>
                    <SelectItem value="TRAFFIC">Traffic</SelectItem>
                    <SelectItem value="AWARENESS">Brand Awareness</SelectItem>
                    <SelectItem value="LEADS">Lead Generation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Budget Type</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Pilih tipe" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily Budget</SelectItem>
                    <SelectItem value="lifetime">Lifetime Budget</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Budget Amount ($)</Label>
              <Input type="number" placeholder="500" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNewCampaign(false)}>Cancel</Button>
            <Button onClick={() => { setShowNewCampaign(false); toast.success("Campaign berhasil dibuat!"); }}>Create Campaign</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Website Dialog */}
      <Dialog open={showNewWebsite} onOpenChange={setShowNewWebsite}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Website</DialogTitle>
            <DialogDescription>Buat website baru dengan integrasi Pixel Events</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Website Name</Label>
              <Input placeholder="Contoh: Toko Online Saya" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea placeholder="Deskripsi singkat website Anda" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Primary Color</Label>
                <Input type="color" defaultValue="#3B82F6" />
              </div>
              <div className="space-y-2">
                <Label>Secondary Color</Label>
                <Input type="color" defaultValue="#1E40AF" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Font Family</Label>
              <Select defaultValue="Inter">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Inter">Inter</SelectItem>
                  <SelectItem value="Poppins">Poppins</SelectItem>
                  <SelectItem value="Roboto">Roboto</SelectItem>
                  <SelectItem value="Open Sans">Open Sans</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNewWebsite(false)}>Cancel</Button>
            <Button onClick={() => {
              setShowNewWebsite(false);
              setIsEditingWebsite(true);
              setSelectedWebsite(mockWebsites[0]);
              toast.success("Website created! Start adding components.");
            }}>Create Website</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Pixel Event Binding Dialog */}
      <Dialog open={showPixelBinding} onOpenChange={setShowPixelBinding}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Add Pixel Event
            </DialogTitle>
            <DialogDescription>Tambahkan Facebook Pixel event ke komponen ini</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Event Name</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="Pilih event" /></SelectTrigger>
                <SelectContent>
                  {pixelEventOptions.map(event => (
                    <SelectItem key={event.name} value={event.name}>
                      <div className="flex items-center gap-2">
                        <span>{event.name}</span>
                        <span className="text-xs text-muted-foreground">- {event.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Trigger</Label>
              <Select defaultValue="click">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="click">On Click</SelectItem>
                  <SelectItem value="view">On View (Element Visible)</SelectItem>
                  <SelectItem value="hover">On Hover</SelectItem>
                  <SelectItem value="submit">On Form Submit</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Custom Parameters (Optional)</Label>
              <Textarea placeholder='{"content_name": "Product Name", "content_type": "product", "value": 99.99}' className="font-mono text-sm" />
              <p className="text-xs text-muted-foreground">Enter JSON format for additional parameters</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPixelBinding(false)}>Cancel</Button>
            <Button onClick={() => {
              if (selectedComponent) {
                const newEvent: PixelEventBinding = {
                  eventName: "AddToCart",
                  trigger: "click",
                  parameters: {}
                };
                setSelectedComponent({
                  ...selectedComponent,
                  pixelEvents: [...selectedComponent.pixelEvents, newEvent]
                });
                setCanvasComponents(canvasComponents.map(c => 
                  c.id === selectedComponent.id 
                    ? { ...c, pixelEvents: [...c.pixelEvents, newEvent] }
                    : c
                ));
              }
              setShowPixelBinding(false);
              toast.success("Pixel event added to component!");
            }}>Add Event</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Code Export Dialog */}
      <Dialog open={showCodeExport} onOpenChange={setShowCodeExport}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Export Code
            </DialogTitle>
            <DialogDescription>Copy atau download kode website Anda</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Copy className="h-4 w-4" /> Copy HTML
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" /> Download ZIP
              </Button>
            </div>
            <div className="bg-muted rounded-lg p-4 overflow-auto max-h-[400px]">
              <pre className="text-xs font-mono">
{`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${selectedWebsite?.name || 'My Website'}</title>
  
  <!-- Facebook Pixel Code -->
  <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', 'YOUR_PIXEL_ID');
    fbq('track', 'PageView');
  </script>
  
  <style>
    /* Generated styles */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: ${selectedWebsite?.fontFamily || 'Inter'}, sans-serif; }
    .hero { padding: 4rem; background: ${selectedWebsite?.primaryColor || '#3B82F6'}; }
    .button { background: ${selectedWebsite?.secondaryColor || '#1E40AF'}; color: white; padding: 1rem 2rem; border-radius: 0.5rem; }
  </style>
</head>
<body>
  ${canvasComponents.map(c => `<section class="${c.type}">${c.type} component</section>`).join('\n  ')}
  
  <!-- Pixel Events -->
  ${canvasComponents.filter(c => c.pixelEvents.length > 0).map(c => 
    c.pixelEvents.map(e => `<script>fbq('track', '${e.eventName}');</script>`).join('\n  ')
  ).join('\n  ')}
</body>
</html>`}
              </pre>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCodeExport(false)}>Close</Button>
            <Button onClick={() => {
              navigator.clipboard.writeText("HTML code copied!");
              toast.success("Code copied to clipboard!");
            }}>Copy to Clipboard</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Helper function for color
function oklch(l: number, c: number, h: number): string {
  return `oklch(${l} ${c} ${h})`;
}
