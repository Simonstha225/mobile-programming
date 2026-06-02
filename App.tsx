import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import styles from './styles';

// ─── Types ────────────────────────────────────────────────────────────────────
type Tab = 'home' | 'orders' | 'vendors' | 'profile';

interface Vendor {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  distance: string;
  badge: string;
  items: number;
  open: boolean;
  emoji: string;
}

interface OrderItem {
  id: string;
  vendor: string;
  items: string[];
  total: string;
  status: 'delivered' | 'preparing' | 'ready';
  date: string;
  emoji: string;
}

interface QuickItem {
  id: string;
  name: string;
  nepali: string;
  price: string;
  unit: string;
  emoji: string;
  tag?: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const vendors: Vendor[] = [
  {
    id: '1',
    name: "Maya Didi's Pasal",
    location: 'Swoyambhu',
    rating: 4.9,
    reviews: 213,
    distance: '0.3 km',
    badge: 'Top Rated',
    items: 18,
    open: true,
    emoji: '🌿',
  },
  {
    id: '2',
    name: 'Hari Fresh Corner',
    location: 'Baneshwor',
    rating: 4.7,
    reviews: 98,
    distance: '0.7 km',
    badge: 'Organic',
    items: 12,
    open: true,
    emoji: '🥦',
  },
  {
    id: '3',
    name: 'Sita Tarkari Pasal',
    location: 'Chabahil',
    rating: 4.5,
    reviews: 67,
    distance: '1.2 km',
    badge: 'New',
    items: 9,
    open: false,
    emoji: '🥕',
  },
];

const recentOrders: OrderItem[] = [
  {
    id: '1',
    vendor: "Maya Didi's Pasal",
    items: ['Tomato 1kg', 'Spinach 500g', 'Onion 1kg'],
    total: 'Rs 145',
    status: 'delivered',
    date: 'Today, 8:12 AM',
    emoji: '🌿',
  },
  {
    id: '2',
    vendor: 'Hari Fresh Corner',
    items: ['Cauliflower 1pc', 'Green Beans 500g'],
    total: 'Rs 120',
    status: 'preparing',
    date: 'Tomorrow, 7:00 AM',
    emoji: '🥦',
  },
  {
    id: '3',
    vendor: "Maya Didi's Pasal",
    items: ['Potato 2kg', 'Garlic 200g'],
    total: 'Rs 180',
    status: 'ready',
    date: 'Today, 7:30 AM',
    emoji: '🌿',
  },
];

const quickItems: QuickItem[] = [
  { id: '1', name: 'Tomato', nepali: 'Golveda', price: '60', unit: 'kg', emoji: '🍅', tag: 'Fresh' },
  { id: '2', name: 'Spinach', nepali: 'Palungo', price: '30', unit: 'bunch', emoji: '🥬', tag: 'Seasonal' },
  { id: '3', name: 'Cauliflower', nepali: 'Kauli', price: '80', unit: 'pc', emoji: '🥦' },
  { id: '4', name: 'Potato', nepali: 'Alu', price: '40', unit: 'kg', emoji: '🥔' },
  { id: '5', name: 'Onion', nepali: 'Pyaj', price: '55', unit: 'kg', emoji: '🧅', tag: 'Popular' },
  { id: '6', name: 'Carrot', nepali: 'Gajar', price: '70', unit: 'kg', emoji: '🥕' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const StatusPill = ({ status }: { status: OrderItem['status'] }) => {
  const config = {
    delivered: { label: 'Delivered', style: styles.pillDelivered, textStyle: styles.pillTextDelivered },
    preparing: { label: 'Preparing', style: styles.pillPreparing, textStyle: styles.pillTextPreparing },
    ready: { label: 'Ready', style: styles.pillReady, textStyle: styles.pillTextReady },
  };
  const c = config[status];
  return (
    <View style={[styles.pill, c.style]}>
      <Text style={[styles.pillText, c.textStyle]}>{c.label}</Text>
    </View>
  );
};

const VendorCard = ({ vendor }: { vendor: Vendor }) => (
  <TouchableOpacity style={styles.vendorCard} activeOpacity={0.85}>
    <View style={styles.vendorCardTop}>
      <View style={styles.vendorEmoji}>
        <Text style={styles.vendorEmojiText}>{vendor.emoji}</Text>
      </View>
      <View style={styles.vendorInfo}>
        <View style={styles.vendorNameRow}>
          <Text style={styles.vendorName}>{vendor.name}</Text>
          {vendor.open ? (
            <View style={styles.openDot} />
          ) : (
            <View style={styles.closedDot} />
          )}
        </View>
        <Text style={styles.vendorLocation}>{vendor.location} · {vendor.distance}</Text>
        <View style={styles.vendorMeta}>
          <Text style={styles.vendorRating}>★ {vendor.rating}</Text>
          <Text style={styles.vendorReviews}>({vendor.reviews})</Text>
          <View style={styles.vendorBadge}>
            <Text style={styles.vendorBadgeText}>{vendor.badge}</Text>
          </View>
        </View>
      </View>
    </View>
    <View style={styles.vendorCardBottom}>
      <Text style={styles.vendorItemCount}>{vendor.items} items available</Text>
      <TouchableOpacity style={styles.vendorOrderBtn}>
        <Text style={styles.vendorOrderBtnText}>Pre-order</Text>
      </TouchableOpacity>
    </View>
  </TouchableOpacity>
);

const OrderCard = ({ order }: { order: OrderItem }) => (
  <TouchableOpacity style={styles.orderCard} activeOpacity={0.85}>
    <View style={styles.orderCardLeft}>
      <Text style={styles.orderEmoji}>{order.emoji}</Text>
      <View>
        <Text style={styles.orderVendor}>{order.vendor}</Text>
        <Text style={styles.orderItems}>{order.items.join(', ')}</Text>
        <Text style={styles.orderDate}>{order.date}</Text>
      </View>
    </View>
    <View style={styles.orderCardRight}>
      <Text style={styles.orderTotal}>{order.total}</Text>
      <StatusPill status={order.status} />
    </View>
  </TouchableOpacity>
);

// ─── Screens ──────────────────────────────────────────────────────────────────

const HomeScreen = () => (
  <ScrollView
    style={styles.screen}
    contentContainerStyle={styles.screenContent}
    showsVerticalScrollIndicator={false}
  >
    {/* Header */}
    <View style={styles.homeHeader}>
      <View>
        <Text style={styles.greeting}>Namaste, Simon 👋</Text>
        <View style={styles.locationRow}>
          <Text style={styles.locationPin}>📍</Text>
          <Text style={styles.locationText}>Swoyambhu, Kathmandu</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.notifBtn}>
        <Text style={styles.notifIcon}>🔔</Text>
        <View style={styles.notifBadge} />
      </TouchableOpacity>
    </View>

    {/* Hero banner */}
    <View style={styles.heroBanner}>
      <View style={styles.heroLeft}>
        <Text style={styles.heroEyebrow}>Order by tonight</Text>
        <Text style={styles.heroTitle}>Get fresh tarkari{'\n'}by 7am tomorrow</Text>
        <TouchableOpacity style={styles.heroBtn}>
          <Text style={styles.heroBtnText}>Browse nearby →</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.heroEmoji}>🥬</Text>
    </View>

    {/* Stats row */}
    <View style={styles.statsRow}>
      <View style={styles.statCard}>
        <Text style={styles.statValue}>4</Text>
        <Text style={styles.statLabel}>Vendors{'\n'}nearby</Text>
      </View>
      <View style={[styles.statCard, styles.statCardMid]}>
        <Text style={styles.statValue}>Rs 145</Text>
        <Text style={styles.statLabel}>Last order{'\n'}saved</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statValue}>12</Text>
        <Text style={styles.statLabel}>Orders{'\n'}this month</Text>
      </View>
    </View>

    {/* Quick reorder */}
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Quick Reorder</Text>
      <TouchableOpacity>
        <Text style={styles.seeAll}>See all</Text>
      </TouchableOpacity>
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickScroll}>
      {quickItems.map(item => (
        <TouchableOpacity key={item.id} style={styles.quickCard} activeOpacity={0.8}>
          {item.tag && (
            <View style={styles.quickTag}>
              <Text style={styles.quickTagText}>{item.tag}</Text>
            </View>
          )}
          <Text style={styles.quickEmoji}>{item.emoji}</Text>
          <Text style={styles.quickName}>{item.name}</Text>
          <Text style={styles.quickNepali}>{item.nepali}</Text>
          <Text style={styles.quickPrice}>Rs {item.price}/{item.unit}</Text>
          <TouchableOpacity style={styles.quickAddBtn}>
            <Text style={styles.quickAddText}>+</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>

    {/* Nearby vendors */}
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Nearby Vendors</Text>
      <TouchableOpacity>
        <Text style={styles.seeAll}>View map</Text>
      </TouchableOpacity>
    </View>
    {vendors.map(v => (
      <VendorCard key={v.id} vendor={v} />
    ))}

    <View style={styles.bottomPad} />
  </ScrollView>
);

const OrdersScreen = () => (
  <ScrollView
    style={styles.screen}
    contentContainerStyle={styles.screenContent}
    showsVerticalScrollIndicator={false}
  >
    <Text style={styles.pageTitle}>My Orders</Text>

    {/* Active order highlight */}
    <View style={styles.activeOrderBanner}>
      <View style={styles.activeOrderLeft}>
        <Text style={styles.activeOrderLabel}>Active Order</Text>
        <Text style={styles.activeOrderVendor}>Hari Fresh Corner</Text>
        <Text style={styles.activeOrderInfo}>Pickup tomorrow at 7:00 AM</Text>
      </View>
      <View style={styles.activeOrderRight}>
        <Text style={styles.activeOrderEmoji}>🥦</Text>
        <View style={styles.activeOrderStatus}>
          <Text style={styles.activeOrderStatusText}>Preparing</Text>
        </View>
      </View>
    </View>

    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Order History</Text>
    </View>
    {recentOrders.map(o => (
      <OrderCard key={o.id} order={o} />
    ))}
    <View style={styles.bottomPad} />
  </ScrollView>
);

const VendorsScreen = () => (
  <ScrollView
    style={styles.screen}
    contentContainerStyle={styles.screenContent}
    showsVerticalScrollIndicator={false}
  >
    <Text style={styles.pageTitle}>Vendors Near You</Text>

    {/* Filter chips */}
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
      {['All', 'Open Now', 'Top Rated', 'Organic', 'Under 1km'].map((f, i) => (
        <TouchableOpacity
          key={f}
          style={[styles.filterChip, i === 0 && styles.filterChipActive]}
        >
          <Text style={[styles.filterChipText, i === 0 && styles.filterChipTextActive]}>{f}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>

    {vendors.map(v => (
      <VendorCard key={v.id} vendor={v} />
    ))}
    <View style={styles.bottomPad} />
  </ScrollView>
);

const ProfileScreen = () => (
  <ScrollView
    style={styles.screen}
    contentContainerStyle={styles.screenContent}
    showsVerticalScrollIndicator={false}
  >
    {/* Profile header */}
    <View style={styles.profileHeader}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarText}>S</Text>
      </View>
      <View>
        <Text style={styles.profileName}>Simon Shrestha</Text>
        <Text style={styles.profilePhone}>+977 98xxxxxxxx</Text>
        <Text style={styles.profileLocation}>📍 Swoyambhu, Kathmandu</Text>
      </View>
    </View>

    {/* Subscription banner */}
    <View style={styles.subBanner}>
      <View>
        <Text style={styles.subTitle}>Weekly Basket Active 🧺</Text>
        <Text style={styles.subDesc}>Auto-orders every Sunday night for Monday pickup</Text>
      </View>
      <TouchableOpacity style={styles.subEditBtn}>
        <Text style={styles.subEditText}>Edit</Text>
      </TouchableOpacity>
    </View>

    {/* Menu items */}
    {[
      { icon: '🧺', label: 'My Subscriptions', sub: '1 active basket' },
      { icon: '📍', label: 'Saved Addresses', sub: 'Home, Office' },
      { icon: '💳', label: 'Payment Methods', sub: 'eSewa, Khalti' },
      { icon: '⭐', label: 'My Reviews', sub: '8 reviews given' },
      { icon: '🔔', label: 'Notifications', sub: 'All alerts on' },
      { icon: '🌐', label: 'Language', sub: 'English / नेपाली' },
      { icon: '❓', label: 'Help & Support', sub: '' },
      { icon: '🚪', label: 'Logout', sub: '' },
    ].map((item, i) => (
      <TouchableOpacity key={i} style={styles.menuItem} activeOpacity={0.7}>
        <Text style={styles.menuIcon}>{item.icon}</Text>
        <View style={styles.menuText}>
          <Text style={styles.menuLabel}>{item.label}</Text>
          {item.sub ? <Text style={styles.menuSub}>{item.sub}</Text> : null}
        </View>
        <Text style={styles.menuArrow}>›</Text>
      </TouchableOpacity>
    ))}
    <View style={styles.bottomPad} />
  </ScrollView>
);

// ─── Bottom Tab Bar ───────────────────────────────────────────────────────────

const tabs: { key: Tab; icon: string; label: string }[] = [
  { key: 'home', icon: '🏠', label: 'Home' },
  { key: 'orders', icon: '📦', label: 'Orders' },
  { key: 'vendors', icon: '🛒', label: 'Vendors' },
  { key: 'profile', icon: '👤', label: 'Profile' },
];

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return <HomeScreen />;
      case 'orders': return <OrdersScreen />;
      case 'vendors': return <VendorsScreen />;
      case 'profile': return <ProfileScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAF7" />

      {/* Screen content */}
      <View style={styles.screenWrapper}>{renderScreen()}</View>

      {/* Bottom tab bar */}
      <View style={styles.tabBar}>
        {tabs.map(tab => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab.key)}
              activeOpacity={0.8}
            >
              <View style={[styles.tabIconWrapper, active && styles.tabIconActive]}>
                <Text style={styles.tabIcon}>{tab.icon}</Text>
              </View>
              <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
