import {
  createIcons,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Building2,
  Check,
  CheckCheck,
  CheckCircle,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Image,
  Inbox,
  Key,
  Layers,
  Link2,
  Mail,
  Phone,
  Plus,
  PlusCircle,
  Printer,
  QrCode,
  RefreshCw,
  Save,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Trash2,
  Upload,
  Users,
  X,
  Zap,
} from 'lucide';

const appIcons = {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Building2,
  Check,
  CheckCheck,
  CheckCircle,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Image,
  Inbox,
  Key,
  Layers,
  Link2,
  Mail,
  Phone,
  Plus,
  PlusCircle,
  Printer,
  QrCode,
  RefreshCw,
  Save,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Store,
  Trash2,
  Upload,
  Users,
  X,
  Zap,
};

const renderIcons = () => {
  createIcons({ icons: appIcons });
};

declare global {
  interface Window {
    lucide?: {
      createIcons: () => void;
    };
  }
}

window.lucide = {
  createIcons: renderIcons,
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderIcons);
} else {
  renderIcons();
}
