'use client';

import {
  Bell,
  ChartColumn,
  Inbox,
  Lock,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Settings,
  Trash2,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/shared/ui/primitives/accordion';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/shared/ui/primitives/alert';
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
} from '@/shared/ui/primitives/alert-dialog';
import { Avatar, AvatarFallback } from '@/shared/ui/primitives/avatar';
import { Badge } from '@/shared/ui/primitives/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shared/ui/primitives/breadcrumb';
import { Button } from '@/shared/ui/primitives/button';
import { Calendar } from '@/shared/ui/primitives/calendar';
import { Card } from '@/shared/ui/primitives/card';
import { Checkbox } from '@/shared/ui/primitives/checkbox';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/shared/ui/primitives/command';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/primitives/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/primitives/dropdown-menu';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/ui/primitives/empty';
import { Input } from '@/shared/ui/primitives/input';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from '@/shared/ui/primitives/input-otp';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/shared/ui/primitives/item';
import { Label } from '@/shared/ui/primitives/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/shared/ui/primitives/popover';
import { RadioGroup, RadioGroupItem } from '@/shared/ui/primitives/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/primitives/select';
import { Separator } from '@/shared/ui/primitives/separator';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/shared/ui/primitives/sheet';
import { Skeleton } from '@/shared/ui/primitives/skeleton';
import { Spinner } from '@/shared/ui/primitives/spinner';
import { Switch } from '@/shared/ui/primitives/switch';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/primitives/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/primitives/tabs';
import { Textarea } from '@/shared/ui/primitives/textarea';
import { Toggle } from '@/shared/ui/primitives/toggle';
import {
  ToggleGroup,
  ToggleGroupItem,
} from '@/shared/ui/primitives/toggle-group';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/shared/ui/primitives/tooltip';
import { Accent } from '@/shared/ui/react/accent';
import { AnnouncementBar } from '@/shared/ui/react/announcement-bar';
import { AuthScreen } from '@/shared/ui/react/auth-screen';
import { ColorBadge } from '@/shared/ui/react/color-badge';
import { ColorDot } from '@/shared/ui/react/color-dot';
import { ColorPicker } from '@/shared/ui/react/color-picker';
import { CommandPalette } from '@/shared/ui/react/command-palette';
import { CountryFlag } from '@/shared/ui/react/country-flag';
import { ErrorState, LoadingRows } from '@/shared/ui/react/data-state';
import { DatePicker } from '@/shared/ui/react/date-picker';
import { DeltaPill } from '@/shared/ui/react/delta-pill';
import { DetailPage } from '@/shared/ui/react/detail-page';
import { DocsLink } from '@/shared/ui/react/docs-link';
import { DotColumns } from '@/shared/ui/react/dot-columns';
import { Field } from '@/shared/ui/react/field';
import { FormNotice } from '@/shared/ui/react/form-notice';
import { FunnelBars } from '@/shared/ui/react/funnel-bars';
import { Heading } from '@/shared/ui/react/heading';
import { IconTile } from '@/shared/ui/react/icon-tile';
import { InboxList } from '@/shared/ui/react/inbox-list';
import { InsightCard } from '@/shared/ui/react/insight-card';
import {
  KanbanBoard,
  KanbanColumn,
  KanbanDropMarker,
} from '@/shared/ui/react/kanban';
import { Kicker } from '@/shared/ui/react/kicker';
import { LanguageMenu } from '@/shared/ui/react/language-menu';
import { Lead } from '@/shared/ui/react/lead';
import { LetterMark } from '@/shared/ui/react/letter-mark';
import { ListPage } from '@/shared/ui/react/list-page';
import { Mark } from '@/shared/ui/react/mark';
import { MeterList } from '@/shared/ui/react/meter-list';
import { CalendarChip, MonthCalendar } from '@/shared/ui/react/month-calendar';
import { NumberField } from '@/shared/ui/react/number-field';
import { PageHeader } from '@/shared/ui/react/page-header';
import { AvatarStack, PersonAvatar } from '@/shared/ui/react/person-avatar';
import { PhotoPicker } from '@/shared/ui/react/photo-picker';
import { ProductSwitcher } from '@/shared/ui/react/product-switcher';
import { ProgressBar } from '@/shared/ui/react/progress-bar';
import { RichTextEditor } from '@/shared/ui/react/rich-text-editor';
import { SectionHeader } from '@/shared/ui/react/section-header';
import { StatTile } from '@/shared/ui/react/stat-tile';
import { defineStatuses, StatusPill } from '@/shared/ui/react/status-pill';
import { LoadingScreen, StatusScreen } from '@/shared/ui/react/status-screen';
import { StepLine } from '@/shared/ui/react/step-line';
import { TopNav } from '@/shared/ui/react/top-nav';
import { WidgetCard } from '@/shared/ui/react/widget-card';

import { BreakdownBars } from '@/shared/ui/react/breakdown-bars';
import { EmptyState } from '@/shared/ui/react/empty-state';
import { FeatureCard } from '@/shared/ui/react/feature-card';
import { LiveBadge } from '@/shared/ui/react/live-badge';
import { Marquee } from '@/shared/ui/react/marquee';
import { MiniCard } from '@/shared/ui/react/mini-card';
import { NavLink } from '@/shared/ui/react/nav-link';
import { PageHero } from '@/shared/ui/react/page-hero';
import { Pill } from '@/shared/ui/react/pill';
import { ProductTile } from '@/shared/ui/react/product-tile';
import { RedactedText } from '@/shared/ui/react/redacted-text';
import { Surface } from '@/shared/ui/react/surface';
import { TableCard } from '@/shared/ui/react/table-card';
import { TextField } from '@/shared/ui/react/text-field';
import { TileGlyph } from '@/shared/ui/react/tile-glyph';
import { Wordmark } from '@/shared/ui/react/wordmark';

/** A white card on the grey page: how panel content sits. */
const OnCard = ({ children }: { children: ReactNode }) => (
  <Card className="w-full max-w-md gap-4 rounded-2xl p-5">{children}</Card>
);

function NumberFieldDemo() {
  const [v, setV] = useState<number | null>(3);
  return (
    <OnCard>
      <Field label="Kaç ay geçerli?">
        <NumberField
          name="months"
          value={v}
          onChange={setV}
          min={1}
          max={12}
          suffix="ay"
        />
      </Field>
    </OnCard>
  );
}

function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Paneli aç
      </Button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Menü</SheetTitle>
            <SheetDescription>Yandan açılan panel.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  );
}

const ROWS = [
  { name: 'Ayşe Demir', role: 'Admin', chats: 42 },
  { name: 'Mert Kaya', role: 'Temsilci', chats: 31 },
  { name: 'Elif Şahin', role: 'Temsilci', chats: 18 },
];

const DemoTable = () => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Kişi</TableHead>
        <TableHead>Rol</TableHead>
        <TableHead className="text-end">Sohbet</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {ROWS.map((r) => (
        <TableRow key={r.name}>
          <TableCell className="font-medium">{r.name}</TableCell>
          <TableCell>{r.role}</TableCell>
          <TableCell className="text-end tabular-nums">{r.chats}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

/** Live examples, keyed by registry item name. Items without one show only their code. */
const TICKET = defineStatuses({
  open: { label: 'Yanıt bekliyor', tone: 'orange' },
  answered: { label: 'Yanıtlandı', tone: 'green' },
  closed: { label: 'Kapandı', tone: 'neutral' },
});

const WEEK_DEMO = [
  { label: 'Pzt', value: 4 },
  { label: 'Sal', value: 6 },
  { label: 'Çar', value: 11 },
  { label: 'Per', value: 7 },
  { label: 'Cum', value: 5 },
  { label: 'Cmt', value: 2 },
  { label: 'Paz', value: 3 },
];

export const DEMOS: Record<string, () => ReactNode> = {
  'status-pill': () => (
    <div className="flex flex-wrap gap-2">
      <StatusPill map={TICKET} status="open" />
      <StatusPill map={TICKET} status="answered" />
      <StatusPill map={TICKET} status="closed" />
    </div>
  ),
  'inbox-list': () => (
    <InboxList
      className="w-full max-w-lg"
      items={[
        {
          href: '#',
          label: 'Onay bekleyen başvuru',
          count: 3,
          hint: 'Business',
          icon: Inbox,
        },
        {
          href: '#',
          label: 'Güvenlik bildirimi',
          count: 1,
          icon: Bell,
          urgent: true,
        },
        { href: '#', label: 'Okunmamış e-posta', count: 0, icon: Inbox },
      ]}
    />
  ),
  'data-state': () => (
    <div className="grid w-full max-w-lg gap-4">
      <div className="rounded-2xl bg-card">
        <LoadingRows rows={3} />
      </div>
      <ErrorState />
    </div>
  ),
  'list-page': () => (
    <div className="w-full max-w-2xl">
      <ListPage
        title="Şirketler"
        description="Ada ya da e-postaya göre ara."
        search={{ placeholder: 'Şirket adı ya da e-posta' }}
        filters={{
          label: 'Durum',
          items: [
            { href: '#', label: 'Tümü', active: true },
            { href: '#', label: 'Aktif', active: false },
          ],
        }}
        meta="3 şirket"
        pagination={{ page: 1, pages: 4, href: () => '#' }}
      >
        <DemoTable />
      </ListPage>
    </div>
  ),
  'detail-page': () => (
    <div className="w-full max-w-2xl">
      <DetailPage
        back={{ href: '#', label: 'Şirketler' }}
        title="Meşhur Kahve"
        status={<StatusPill map={TICKET} status="answered" />}
        description="Kayıt: 12 Aralık 2026"
        actions={<Button variant="outline">Düzenle</Button>}
        stats={[
          { label: 'Üye', value: '8', emphasis: true },
          { label: 'Açık sohbet', value: '3' },
        ]}
        tabs={[
          { href: '#', label: 'Özet', active: true },
          { href: '#', label: 'Ödemeler', active: false },
        ]}
      />
    </div>
  ),
  'top-nav': () => (
    <TopNav
      brand={<span className="text-xl font-semibold">nuven</span>}
      items={[
        { href: '/', label: 'Genel bakış' },
        {
          label: 'Analitik',
          description: 'Site ve dokümantasyon ziyaretleri tek yerde.',
          items: [
            {
              href: '/a',
              label: 'Tanıtım sitesi',
              description: 'Ziyaretçiler, kaynaklar, sayfalar',
            },
            {
              href: '/b',
              label: 'UI registry',
              description: 'ui.nuven.im ziyaretleri',
            },
            {
              href: '/c',
              label: 'Dokümantasyon',
              description: 'docs.nuven.im ziyaretleri',
            },
          ],
        },
        { href: '/posta', label: 'Posta', badge: 3 },
      ]}
    />
  ),
  'product-switcher': () => (
    <ProductSwitcher
      current="main"
      products={[
        { key: 'main', title: 'Yönetim', href: '#' },
        { key: 'chat', title: 'Gizli sohbet', href: '#' },
      ]}
    />
  ),
  'widget-card': () => (
    <WidgetCard title="Gelir" actions={[{ label: 'Ayrıntılar', href: '#' }]}>
      <p className="text-5xl font-semibold">$41.540</p>
    </WidgetCard>
  ),
  'funnel-bars': () => (
    <FunnelBars
      steps={[
        { label: 'Ziyaret', value: 65200 },
        { label: 'İndir sayfası', value: 54800 },
        { label: 'İlk açılış', value: 48600 },
        { label: 'Hesap', value: 38300 },
        { label: 'Ödeme', value: 32900 },
      ]}
      active={2}
    />
  ),
  'meter-list': () => (
    <MeterList
      items={[
        { label: 'Online', value: '$26.800', share: 0.7, tone: 'green' },
        { label: 'Abonelik', value: '$10.400', share: 0.5, tone: 'blue' },
        { label: 'Mağaza', value: '$4.340', share: 0.35, tone: 'pink' },
      ]}
    />
  ),
  'dot-columns': () => <DotColumns items={WEEK_DEMO} />,
  'step-line': () => (
    <StepLine
      points={[20, 18, 24, 30, 28, 33, 42, 36, 38, 25, 27, 26]}
      labels={['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz']}
      format={(v) => `%${v}`}
    />
  ),
  'insight-card': () => (
    <InsightCard
      items={[
        {
          value: '%75',
          title: 'Onay oranı geçen haftaya göre %4 arttı.',
          body: 'Başarısız işlemler 950 azaldı.',
        },
        {
          value: '+120',
          title: 'Bu hafta 120 yeni şirket.',
          body: 'Geçen haftanın iki katı.',
        },
      ]}
    />
  ),
  'delta-pill': () => (
    <div className="flex gap-2">
      <DeltaPill value={15} />
      <DeltaPill value={-4} />
    </div>
  ),
  'photo-picker': () => <PhotoPicker name="Mehmet" onSave={() => undefined} />,
  'command-palette': () => (
    <CommandPalette
      pages={[
        {
          key: 'a',
          group: 'Sayfalar',
          label: 'Şirketler',
          href: '#',
          icon: Inbox,
        },
        {
          key: 'b',
          group: 'Sayfalar',
          label: 'Başvurular',
          href: '#',
          icon: Bell,
        },
      ]}
    />
  ),
  button: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Kaydet</Button>
      <Button variant="outline">Vazgeç</Button>
      <Button variant="secondary">İkincil</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">
        <Trash2 /> Sil
      </Button>
      <Button size="icon" aria-label="Ekle">
        <Plus />
      </Button>
      <Button isLoading>Kaydediliyor</Button>
    </div>
  ),
  badge: () => (
    <Card className="flex-row flex-wrap gap-2 rounded-2xl p-5">
      <Badge>Aktif</Badge>
      <Badge variant="secondary">Taslak</Badge>
      <Badge variant="outline">Bekliyor</Badge>
      <Badge variant="destructive">Süresi doldu</Badge>
    </Card>
  ),
  card: () => (
    <Card className="w-full max-w-sm gap-2 rounded-2xl p-6">
      <p className="font-sans text-lg font-semibold">Canlı destek</p>
      <p className="text-sm text-muted-foreground">
        10 temsilci koltuğu, sınırsız sohbet.
      </p>
    </Card>
  ),
  input: () => (
    <OnCard>
      <Label htmlFor="d-email">E-posta</Label>
      <Input id="d-email" placeholder="ornek@sirket.com" />
    </OnCard>
  ),
  textarea: () => (
    <OnCard>
      <Textarea placeholder="Mesajını yaz…" rows={3} />
    </OnCard>
  ),
  label: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="d-terms" />
      <Label htmlFor="d-terms">Sözleşmeyi okudum</Label>
    </div>
  ),
  checkbox: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="d-c" defaultChecked />
      <Label htmlFor="d-c">E-posta bildirimleri</Label>
    </div>
  ),
  switch: () => (
    <div className="flex items-center gap-3">
      <Switch id="d-s" defaultChecked />
      <Label htmlFor="d-s">Otomatik yenileme</Label>
    </div>
  ),
  'radio-group': () => (
    <RadioGroup defaultValue="monthly" className="gap-3">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="monthly" id="d-m" />
        <Label htmlFor="d-m">Aylık</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="yearly" id="d-y" />
        <Label htmlFor="d-y">Yıllık (2 ay bedava)</Label>
      </div>
    </RadioGroup>
  ),
  select: () => (
    <OnCard>
      <Select defaultValue="auto">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="auto">Otomatik</SelectItem>
          <SelectItem value="tr">Türkçe</SelectItem>
          <SelectItem value="en">English</SelectItem>
        </SelectContent>
      </Select>
    </OnCard>
  ),
  'input-otp': () => (
    <InputOTP maxLength={6}>
      <InputOTPGroup>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <InputOTPSlot key={i} index={i} />
        ))}
      </InputOTPGroup>
    </InputOTP>
  ),
  alert: () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert>
        <Bell />
        <AlertTitle>Aboneliğin 5 gün sonra bitiyor</AlertTitle>
        <AlertDescription>Yenilemeyi açarsan kesinti olmaz.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <Bell />
        <AlertTitle>Ödeme alınamadı</AlertTitle>
        <AlertDescription>
          Kartını güncellemezsen abonelik bugün biter.
        </AlertDescription>
      </Alert>
    </div>
  ),
  'alert-dialog': () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Kişiyi çıkar</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Ayşe ekipten çıkarılsın mı?</AlertDialogTitle>
          <AlertDialogDescription>
            Cihazları yeni mesajları hemen almayı bırakır.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Vazgeç</AlertDialogCancel>
          <AlertDialogAction>Çıkar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
  dialog: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Pencereyi aç</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Kişi ekle</DialogTitle>
          <DialogDescription>E-postayı gir, rolleri seç.</DialogDescription>
        </DialogHeader>
        <Input placeholder="ornek@sirket.com" />
        <Button>Davet et</Button>
      </DialogContent>
    </Dialog>
  ),
  sheet: () => <SheetDemo />,
  'dropdown-menu': () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Diğer">
          <MoreHorizontal />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Sohbet</DropdownMenuLabel>
        <DropdownMenuItem>
          <Inbox /> Kuyruğa bırak
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Settings /> Ayarlar
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Trash2 /> Kapat
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  popover: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Aç</Button>
      </PopoverTrigger>
      <PopoverContent>Küçük bir açılır panel.</PopoverContent>
    </Popover>
  ),
  tooltip: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Bildirimler">
            <Bell />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Bildirimler</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  accordion: () => (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="a">
        <AccordionTrigger>Widget hangi dilde açılır?</AccordionTrigger>
        <AccordionContent>
          Ziyaretçinin seçimi, data-lang, sayfa dili, tarayıcı dili.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Mesajlar ne kadar saklanır?</AccordionTrigger>
        <AccordionContent>Son mesajdan sonra 30 gün.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  tabs: () => (
    <Tabs defaultValue="today" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="today">Bugün</TabsTrigger>
        <TabsTrigger value="week">Bu hafta</TabsTrigger>
        <TabsTrigger value="month">Bu ay</TabsTrigger>
      </TabsList>
      <TabsContent value="today" className="pt-3 text-sm text-muted-foreground">
        12 yeni sohbet
      </TabsContent>
      <TabsContent value="week" className="pt-3 text-sm text-muted-foreground">
        84 yeni sohbet
      </TabsContent>
      <TabsContent value="month" className="pt-3 text-sm text-muted-foreground">
        311 yeni sohbet
      </TabsContent>
    </Tabs>
  ),
  toggle: () => (
    <Toggle aria-label="Bildirimler">
      <Bell /> Bildirim
    </Toggle>
  ),
  'toggle-group': () => (
    <Card className="rounded-2xl p-5">
      <ToggleGroup type="single" defaultValue="desktop">
        <ToggleGroupItem value="desktop">Masaüstü</ToggleGroupItem>
        <ToggleGroupItem value="mobile">Mobil</ToggleGroupItem>
      </ToggleGroup>
    </Card>
  ),
  avatar: () => (
    <div className="flex gap-2">
      <Avatar>
        <AvatarFallback>AD</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MK</AvatarFallback>
      </Avatar>
    </div>
  ),
  breadcrumb: () => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Ana sayfa</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Ayarlar</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Widget</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
  separator: () => (
    <div className="w-full max-w-sm text-sm">
      Üst
      <Separator className="my-3" />
      Alt
    </div>
  ),
  skeleton: () => (
    <div className="flex w-full max-w-sm items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  ),
  spinner: () => <Spinner />,
  table: () => (
    <Card className="w-full max-w-lg rounded-2xl p-2">
      <DemoTable />
    </Card>
  ),
  calendar: () => (
    <Card className="w-fit rounded-2xl p-3">
      <Calendar mode="single" />
    </Card>
  ),
  command: () => (
    <Card className="w-full max-w-md overflow-hidden rounded-2xl p-0">
      <Command>
        <CommandInput placeholder="Ara…" />
        <CommandList>
          <CommandEmpty>Sonuç yok.</CommandEmpty>
          <CommandGroup heading="Sayfalar">
            <CommandItem>Gelen kutusu</CommandItem>
            <CommandItem>İstatistikler</CommandItem>
            <CommandItem>Ayarlar</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </Card>
  ),
  empty: () => (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <MessageCircle />
        </EmptyMedia>
        <EmptyTitle>Açık sohbet yok</EmptyTitle>
        <EmptyDescription>
          Yeni bir ziyaretçi yazınca burada görünür.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">Kodu al</Button>
      </EmptyContent>
    </Empty>
  ),
  item: () => (
    <Item className="w-full max-w-md bg-card">
      <ItemMedia>
        <IconTile>
          <ChartColumn className="size-5" />
        </IconTile>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>İstatistikler</ItemTitle>
        <ItemDescription>Bugün 12 yeni sohbet</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Aç
        </Button>
      </ItemActions>
    </Item>
  ),
  accent: () => (
    <Heading size="title">
      Müşterilerinle <Accent>şifreli</Accent> konuş.
    </Heading>
  ),
  'announcement-bar': () => (
    <div className="w-full">
      <AnnouncementBar href="#" cta="Yenile">
        Aboneliğin 3 gün sonra bitiyor.
      </AnnouncementBar>
    </div>
  ),
  'country-flag': () => (
    <div className="flex items-center gap-3">
      <CountryFlag code="TR" className="h-5" />
      <CountryFlag code="DE" className="h-5" />
      <CountryFlag code="US" className="h-5" />
    </div>
  ),
  'date-picker': () => (
    <OnCard>
      <Field label="Bitiş tarihi">
        <DatePicker name="ends" fromToday />
      </Field>
    </OnCard>
  ),
  'docs-link': () => <DocsLink to="/business/widget-kurulumu" />,
  field: () => (
    <OnCard>
      <Field label="Şirket adı" hint="Faturada görünür.">
        <Input placeholder="Mağaza adı" defaultValue="Kahve Dükkanı" />
      </Field>
    </OnCard>
  ),
  'form-notice': () => (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FormNotice tone="success">Kaydedildi.</FormNotice>
      <FormNotice tone="error">Bu kod geçersiz.</FormNotice>
    </div>
  ),
  heading: () => (
    <div className="flex flex-col gap-2">
      <Heading size="display" as="h1">
        Başlık
      </Heading>
      <Heading size="title">Bölüm başlığı</Heading>
    </div>
  ),
  'icon-tile': () => (
    <div className="flex gap-3">
      <IconTile>
        <Inbox className="size-5" />
      </IconTile>
      <IconTile>
        <Settings className="size-5" />
      </IconTile>
    </div>
  ),
  kicker: () => <Kicker>Canlı Destek</Kicker>,
  'language-menu': () => (
    <LanguageMenu
      compact
      label="Dil"
      options={[
        { lang: 'tr', label: 'Türkçe', href: '#', current: true },
        { lang: 'en', label: 'English', href: '#', current: false },
        { lang: 'de', label: 'Deutsch', href: '#', current: false },
        { lang: 'ru', label: 'Русский', href: '#', current: false },
        { lang: 'ar', label: 'العربية', href: '#', current: false },
      ]}
    />
  ),
  lead: () => <Lead>Web sitene tek satır kodla canlı destek ekle.</Lead>,
  mark: () => (
    <div className="flex items-center gap-4">
      <Mark className="size-12" />
      <span className="rounded-2xl bg-primary p-3">
        <Mark inverted className="size-12" />
      </span>
    </div>
  ),
  'number-field': () => <NumberFieldDemo />,
  'page-header': () => (
    <PageHeader
      title="Widget"
      description="Sitene ekleyeceğin sohbet balonunu kur ve görünümünü ayarla."
      docs="/business/widget-kurulumu"
      aside={<Button>Kaydet</Button>}
      className="w-full"
    />
  ),
  'section-header': () => (
    <SectionHeader
      kicker="Fiyatlar"
      title="Tek plan, her şey dahil."
      lead="10 temsilci koltuğu ve sınırsız sohbet."
    />
  ),
  'auth-screen': () => (
    <div className="w-full overflow-hidden rounded-2xl bg-background [&_main]:min-h-0">
      <AuthScreen
        title="Görev Yöneticisi"
        description="E-postana 6 haneli bir kod göndereceğiz."
      >
        <Button size="lg">Kod gönder</Button>
      </AuthScreen>
    </div>
  ),
  'status-screen': () => (
    <div className="grid w-full gap-4 sm:grid-cols-2 [&_main]:min-h-64 [&_main]:rounded-2xl [&_main]:bg-background">
      <LoadingScreen label="Giriş yapılıyor…" />
      <StatusScreen
        title="Görevler yüklenemedi"
        description="Geçici bir sorun olabilir."
        actions={<Button>Yeniden dene</Button>}
      />
    </div>
  ),
  'color-picker': () => {
    const PickerDemo = () => {
      const [c, setC] = useState('#0071e3');
      return <ColorPicker value={c} onChange={setC} label="Renk seç" />;
    };
    return <PickerDemo />;
  },
  'color-dot': () => (
    <div className="flex gap-3">
      <ColorDot color="#0071e3" />
      <ColorDot color="#16a34a" />
      <ColorDot color="#f59e0b" />
    </div>
  ),
  'color-badge': () => (
    <div className="flex flex-wrap gap-2">
      <ColorBadge color="#0071e3" uppercase>
        Devam ediyor
      </ColorBadge>
      <ColorBadge color="#16a34a" uppercase>
        Tamamlandı
      </ColorBadge>
      <ColorBadge
        color="#db2777"
        onRemove={() => undefined}
        removeLabel="tasarım etiketini kaldır"
      >
        tasarım
      </ColorBadge>
    </div>
  ),
  'letter-mark': () => (
    <div className="flex gap-3">
      <LetterMark name="Ürün" color="#0071e3" />
      <LetterMark name="Pazarlama" color="#7c3aed" className="size-8 text-sm" />
    </div>
  ),
  'person-avatar': () => (
    <div className="flex items-center gap-4">
      <PersonAvatar person={{ name: 'Ayşe' }} />
      <AvatarStack
        people={[
          { name: 'Ayşe' },
          { name: 'Mert' },
          { name: 'Deniz' },
          { name: 'Ece' },
          { name: 'Can' },
        ]}
      />
    </div>
  ),
  'progress-bar': () => (
    <div className="w-64">
      <ProgressBar value={3} max={5} />
    </div>
  ),
  kanban: () => (
    <KanbanBoard className="min-h-0 w-full">
      <KanbanColumn
        label="Yapılacak"
        header={
          <ColorBadge color="#8e8e93" uppercase>
            Yapılacak
          </ColorBadge>
        }
        count={2}
        onAdd={() => undefined}
        addText="Görev ekle"
      >
        <Card className="p-3 text-sm">Fiyat sayfası</Card>
        <KanbanDropMarker />
        <Card className="p-3 text-sm">Lansman e-postası</Card>
      </KanbanColumn>
      <KanbanColumn
        label="Devam ediyor"
        header={
          <ColorBadge color="#0071e3" uppercase>
            Devam ediyor
          </ColorBadge>
        }
        count={1}
      >
        <Card className="p-3 text-sm">Yeni logo</Card>
      </KanbanColumn>
    </KanbanBoard>
  ),
  'month-calendar': () => {
    const MonthDemo = () => {
      const [month, setMonth] = useState(() => new Date());
      return (
        <div className="w-full">
          <MonthCalendar
            month={month}
            onMonthChange={setMonth}
            onAddDay={() => undefined}
            renderDay={(d) =>
              d.getDate() === 12 ? (
                <CalendarChip color="#0071e3">Lansman</CalendarChip>
              ) : null
            }
          />
        </div>
      );
    };
    return <MonthDemo />;
  },
  'rich-text-editor': () => {
    const EditorDemo = () => {
      const [html, setHtml] = useState(
        '<h2>Başlık</h2><p>Bir <strong>açıklama</strong> yaz.</p>',
      );
      return (
        <div className="w-full">
          <RichTextEditor value={html} onChange={setHtml} />
        </div>
      );
    };
    return <EditorDemo />;
  },
  'stat-tile': () => (
    <div className="grid w-full max-w-lg grid-cols-2 gap-3">
      <StatTile label="Yeni sohbet" value="128" hint="bu hafta" emphasis />
      <StatTile label="İlk yanıt" value="1 dk 40 sn" hint="ortalama" />
    </div>
  ),
  surface: () => (
    <Surface className="w-full max-w-sm p-6 text-sm">Yüzey kutusu</Surface>
  ),
  'table-card': () => (
    <TableCard
      title="Şirket ekibi"
      meta="3/10 koltuk"
      action={
        <Button size="sm">
          <Plus /> Kişi ekle
        </Button>
      }
      className="w-full max-w-lg"
    >
      <DemoTable />
    </TableCard>
  ),
  'text-field': () => (
    <OnCard>
      <TextField
        placeholder="Örn. Ayşe"
        label="Görünen ad"
        hint="Ziyaretçiler bu adı görür."
        defaultValue="Ayşe"
      />
    </OnCard>
  ),
  wordmark: () => (
    <div className="flex flex-col gap-3">
      <Wordmark uid="demo-1" />
      <Wordmark uid="demo-2" product="Business" />
    </div>
  ),
  'product-tile': () => (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <ProductTile
        tone="blue"
        kicker="Canlı Destek"
        title="Yazışmayı biz de göremeyiz."
        body="Mesaj ziyaretçinin tarayıcısında şifrelenir."
        visual={
          <TileGlyph inverted>
            <Lock />
          </TileGlyph>
        }
      />
      <ProductTile
        title="Çerez ve takip yok"
        body={<RedactedText>Widget çerez bırakmaz.</RedactedText>}
        visual={
          <TileGlyph>
            <Bell />
          </TileGlyph>
        }
      />
    </div>
  ),
  'tile-glyph': () => (
    <div className="flex gap-4">
      <TileGlyph>
        <Lock />
      </TileGlyph>
      <span className="rounded-3xl bg-primary p-4">
        <TileGlyph inverted>
          <Lock />
        </TileGlyph>
      </span>
    </div>
  ),
  'redacted-text': () => (
    <p className="max-w-sm text-lg">
      <RedactedText>Ziyaretçi hiçbir bilgi vermeden yazar.</RedactedText>
    </p>
  ),
  'mini-card': () => (
    <div className="w-full max-w-xs">
      <MiniCard
        icon={<Inbox className="size-4" />}
        title="Şirket hesabını aç"
        body="E-postanla giriş yap."
      />
    </div>
  ),
  marquee: () => (
    <div className="w-full overflow-hidden">
      <Marquee
        items={[
          'Uçtan uca şifreli',
          'Çerez yok',
          'Tek satır kod',
          'Ekip paneli',
        ]}
      />
    </div>
  ),
  'nav-link': () => (
    <nav className="flex rounded-2xl bg-card p-2">
      <NavLink href="#" label="Özellikler" current />
      <NavLink href="#" label="Fiyatlar" />
      <NavLink href="#" label="SSS" />
    </nav>
  ),
  'page-hero': () => (
    <div className="w-full">
      <PageHero
        kicker="Yardım"
        title="Destek"
        lead="Sık karşılaşılan durumların cevapları aşağıda."
      />
    </div>
  ),
  pill: () => (
    <Card className="flex-row flex-wrap gap-2 rounded-2xl p-5">
      <Pill tone="neutral">Taslak</Pill>
      <Pill tone="blue">Aktif</Pill>
      <Pill tone="orange">Bekliyor</Pill>
      <Pill tone="red">İptal</Pill>
    </Card>
  ),
  'live-badge': () => <LiveBadge count={3} />,
  'feature-card': () => (
    <div className="w-full max-w-sm">
      <FeatureCard
        icon={<MessageCircle className="size-5" />}
        title="Canlı destek"
        description="Sitene şifreli sohbet ekle."
        action={<Button size="sm">Aç</Button>}
      />
    </div>
  ),
  'empty-state': () => (
    <div className="w-full max-w-md">
      <EmptyState
        icon={<Inbox />}
        title="Henüz kayıt yok"
        description="Yeni kayıtlar burada görünür."
      />
    </div>
  ),
  'breakdown-bars': () => (
    <div className="w-full max-w-md">
      <BreakdownBars
        title="Diller"
        unit="sohbet"
        rows={[
          { label: 'Türkçe', value: 182 },
          { label: 'English', value: 74 },
          { label: 'Deutsch', value: 21 },
        ]}
      />
    </div>
  ),
};
