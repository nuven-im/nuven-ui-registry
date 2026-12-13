'use client';

import Image from '@tiptap/extension-image';
import { EditorContent, useEditor, useEditorState } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from 'lucide-react';

import { Card } from '@/shared/ui/primitives/card';
import { Separator } from '@/shared/ui/primitives/separator';
import { Toggle } from '@/shared/ui/primitives/toggle';

/**
 * Rich text editor (help articles, task descriptions): headings, bold, italic, underline, quotes, lists,
 * https links and images, dividers. Nuven APIs keep exactly this subset and clean anything
 * else away.
 */
export function RichTextEditor({
  value,
  onChange,
  id,
}: {
  value: string;
  onChange: (html: string) => void;
  id?: string;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false, autolink: true, defaultProtocol: 'https' },
      }),
      Image,
    ],
    content: value,
    editorProps: {
      attributes: {
        ...(id ? { id } : {}),
        dir: 'auto',
        class:
          'prose-nuven min-h-56 px-4 py-3 outline-none text-[15px] leading-relaxed',
      },
    },
    onUpdate: ({ editor: e }) => onChange(e.isEmpty ? '' : e.getHTML()),
  });

  const state = useEditorState({
    editor,
    selector: ({ editor: e }) =>
      e
        ? {
            h2: e.isActive('heading', { level: 2 }),
            h3: e.isActive('heading', { level: 3 }),
            bold: e.isActive('bold'),
            italic: e.isActive('italic'),
            underline: e.isActive('underline'),
            strike: e.isActive('strike'),
            bullet: e.isActive('bulletList'),
            ordered: e.isActive('orderedList'),
            quote: e.isActive('blockquote'),
            link: e.isActive('link'),
            canUndo: e.can().undo(),
            canRedo: e.can().redo(),
          }
        : null,
  });

  const setLink = () => {
    if (!editor) return;
    const prev = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt(
      'Bağlantı adresi (boş bırakırsan kaldırılır)',
      prev ?? 'https://',
    );
    if (url === null) return;
    const chain = editor.chain().focus().extendMarkRange('link');
    if (url.trim() === '' || url === 'https://') chain.unsetLink().run();
    else chain.setLink({ href: url.trim() }).run();
  };

  const addImage = () => {
    if (!editor) return;
    const src = window.prompt('Görsel adresi (https://…)', 'https://');
    if (!src || !/^https:\/\/\S+$/u.test(src.trim())) return;
    editor.chain().focus().setImage({ src: src.trim() }).run();
  };

  const groups = [
    [
      {
        key: 'h2',
        label: 'Başlık',
        icon: Heading2,
        on: state?.h2,
        run: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
      },
      {
        key: 'h3',
        label: 'Alt başlık',
        icon: Heading3,
        on: state?.h3,
        run: () => editor?.chain().focus().toggleHeading({ level: 3 }).run(),
      },
    ],
    [
      {
        key: 'bold',
        label: 'Kalın',
        icon: Bold,
        on: state?.bold,
        run: () => editor?.chain().focus().toggleBold().run(),
      },
      {
        key: 'italic',
        label: 'İtalik',
        icon: Italic,
        on: state?.italic,
        run: () => editor?.chain().focus().toggleItalic().run(),
      },
      {
        key: 'underline',
        label: 'Altı çizili',
        icon: Underline,
        on: state?.underline,
        run: () => editor?.chain().focus().toggleUnderline().run(),
      },
      {
        key: 'strike',
        label: 'Üstü çizili',
        icon: Strikethrough,
        on: state?.strike,
        run: () => editor?.chain().focus().toggleStrike().run(),
      },
    ],
    [
      {
        key: 'bullet',
        label: 'Madde listesi',
        icon: List,
        on: state?.bullet,
        run: () => editor?.chain().focus().toggleBulletList().run(),
      },
      {
        key: 'ordered',
        label: 'Sıralı liste',
        icon: ListOrdered,
        on: state?.ordered,
        run: () => editor?.chain().focus().toggleOrderedList().run(),
      },
      {
        key: 'quote',
        label: 'Alıntı',
        icon: Quote,
        on: state?.quote,
        run: () => editor?.chain().focus().toggleBlockquote().run(),
      },
    ],
    [
      {
        key: 'link',
        label: 'Bağlantı',
        icon: Link2,
        on: state?.link,
        run: setLink,
      },
      {
        key: 'image',
        label: 'Görsel ekle',
        icon: ImagePlus,
        on: false,
        run: addImage,
      },
      {
        key: 'hr',
        label: 'Ayırıcı çizgi',
        icon: Minus,
        on: false,
        run: () => editor?.chain().focus().setHorizontalRule().run(),
      },
    ],
  ];

  return (
    <Card className="gap-0 overflow-hidden rounded-xl border border-input py-0 focus-within:border-primary">
      <div className="flex flex-wrap items-center gap-1 border-b border-border px-2 py-1.5">
        {groups.map((g, gi) => (
          <div key={gi} className="flex items-center gap-1">
            {gi > 0 && (
              <Separator orientation="vertical" className="mx-1 !h-5" />
            )}
            {g.map((t) => (
              <Toggle
                key={t.key}
                size="sm"
                pressed={Boolean(t.on)}
                onMouseDown={(e) => e.preventDefault()}
                onPressedChange={t.run}
                aria-label={t.label}
                title={t.label}
                className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
              >
                <t.icon className="size-4" aria-hidden />
              </Toggle>
            ))}
          </div>
        ))}
        <Separator orientation="vertical" className="mx-1 !h-5" />
        <Toggle
          size="sm"
          pressed={false}
          onMouseDown={(e) => e.preventDefault()}
          onPressedChange={() => editor?.chain().focus().undo().run()}
          disabled={!state?.canUndo}
          aria-label="Geri al"
          title="Geri al"
        >
          <Undo2 className="size-4" aria-hidden />
        </Toggle>
        <Toggle
          size="sm"
          pressed={false}
          onMouseDown={(e) => e.preventDefault()}
          onPressedChange={() => editor?.chain().focus().redo().run()}
          disabled={!state?.canRedo}
          aria-label="Yinele"
          title="Yinele"
        >
          <Redo2 className="size-4" aria-hidden />
        </Toggle>
      </div>
      <EditorContent editor={editor} />
    </Card>
  );
}
