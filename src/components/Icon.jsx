import {
    ArrowLeft,
    AtSign,
    Camera,
    HelpCircle,
    Menu,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
    Users,
    X
} from 'lucide-react'

const ICON_MAP = {
    ArrowLeft,
    AtSign,
    Camera,
    HelpCircle,
    Menu,
    Minus,
    Plus,
    ShoppingBag,
    Trash2,
    Users,
    X
}

// Generisk ikonkomponent så att vi kan skriva <Icon name="Coffee" />
export default function Icon({ name, size = 20, ...props }) {
    const Component = ICON_MAP[name] || HelpCircle
    return <Component size={size} {...props} />
}
