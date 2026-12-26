'use client';

import { Pencil } from 'lucide-react';
import { useState } from 'react';
import Cropper, { type Area } from 'react-easy-crop';

import { cn } from '@/shared/lib/utils';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/shared/ui/primitives/avatar';
import { Button } from '@/shared/ui/primitives/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/primitives/dialog';
import { Slider } from '@/shared/ui/primitives/slider';
import { notify } from '@/shared/ui/react/notify';

const SIZES = {
  md: { box: 'size-24', letter: 'text-2xl' },
  lg: { box: 'size-32', letter: 'text-3xl' },
};

/** Draws the cropped square at `px` and returns a JPEG data URL under `maxLength` characters. */
function render(src: string, area: Area, px: number, maxLength: number) {
  return new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = c.height = px;
      c.getContext('2d')!.drawImage(
        img,
        area.x,
        area.y,
        area.width,
        area.height,
        0,
        0,
        px,
        px,
      );
      // JPEG (Safari can't write WEBP); lower the quality until it fits.
      let q = 0.9;
      let url = c.toDataURL('image/jpeg', q);
      while (url.length > maxLength && q > 0.3) {
        q -= 0.1;
        url = c.toDataURL('image/jpeg', q);
      }
      resolve(url);
    };
    img.onerror = () => reject(new Error('Görsel açılamadı.'));
    img.src = src;
  });
}

/**
 * Profile photo picker: the photo (or the name's first letter) with a pencil badge; a click
 * picks a file, a round crop dialog with zoom follows, and `onSave` gets a square JPEG data URL.
 */
export function PhotoPicker({
  value,
  name,
  onSave,
  busy = false,
  size = 'md',
  layout = 'row',
  hint = 'Değiştirmek için fotoğrafa tıkla.',
  output = 256,
  maxLength = 110_000,
  className,
}: {
  value?: string;
  name: string;
  onSave: (dataUrl: string) => Promise<void> | void;
  busy?: boolean;
  size?: keyof typeof SIZES;
  /** `row`: hint beside the photo; `column`: below it, centered. */
  layout?: 'row' | 'column';
  /** Text next to the photo; `false` hides it. */
  hint?: string | false;
  /** Saved image width and height in pixels. */
  output?: number;
  /** Largest data URL length kept (the API's limit). */
  maxLength?: number;
  className?: string;
}) {
  const [src, setSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [saving, setSaving] = useState(false);
  const s = SIZES[size];
  const locked = busy || saving;

  const close = () => {
    if (src) URL.revokeObjectURL(src);
    setSrc(null);
    setZoom(1);
    setCrop({ x: 0, y: 0 });
  };

  const pick = (file: File) => {
    if (!file.type.startsWith('image/'))
      return void notify.error('Bir görsel seç (PNG, JPG veya WEBP).');
    setSrc(URL.createObjectURL(file));
  };

  const apply = async () => {
    if (!src || !area) return;
    setSaving(true);
    try {
      await onSave(await render(src, area, output, maxLength));
      close();
    } catch (err) {
      notify.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={cn(
        'flex gap-4',
        layout === 'row' ? 'items-center' : 'flex-col items-center text-center',
        className,
      )}
    >
      <label
        className={cn(
          'relative block shrink-0 cursor-pointer rounded-full',
          s.box,
          locked && 'pointer-events-none',
        )}
        aria-label="Fotoğrafı değiştir"
      >
        <Avatar className={s.box}>
          {value ? <AvatarImage src={value} alt="" /> : null}
          <AvatarFallback
            className={cn(
              'bg-primary font-semibold text-primary-foreground uppercase',
              s.letter,
            )}
          >
            {name.slice(0, 1) || '?'}
          </AvatarFallback>
        </Avatar>
        <span className="absolute end-0 bottom-0 flex size-8 items-center justify-center rounded-full bg-card text-primary ring-4 ring-background">
          <Pencil className="size-4" aria-hidden />
        </span>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          hidden
          disabled={locked}
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (f) pick(f);
          }}
        />
      </label>
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}

      <Dialog open={!!src} onOpenChange={(o) => !o && close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Fotoğrafı kırp</DialogTitle>
            <DialogDescription>
              Sürükleyerek konumla, kaydırıcıyla yakınlaştır.
            </DialogDescription>
          </DialogHeader>
          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted">
            {src && (
              <Cropper
                image={src}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={(_, px) => setArea(px)}
              />
            )}
          </div>
          <Slider
            min={1}
            max={3}
            step={0.01}
            value={[zoom]}
            onValueChange={([z]) => setZoom(z)}
            aria-label="Yakınlaştır"
          />
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={close}
              disabled={locked}
            >
              Vazgeç
            </Button>
            <Button
              type="button"
              onClick={() => void apply()}
              disabled={locked || !area}
            >
              {saving ? 'Kaydediliyor…' : 'Kaydet'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
