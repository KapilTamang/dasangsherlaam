"use client";

import * as React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";

import { Button } from "@/components/ui/button";

import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Heading6,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link as LinkIcon,
  Unlink,
} from "lucide-react";

type TextEditorProps = {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
};

export function TextEditor({value, onChange, disabled = false,}: TextEditorProps) {

    const editor = useEditor({
        immediatelyRender: false,
        editable: !disabled,
        extensions: [
            StarterKit.configure({
                link: false,
                heading: {
                    levels: [1, 2, 3, 4, 5, 6],
                },
            }),
            Link.configure({
                openOnClick: false,
                autolink: true,
                defaultProtocol: "https",
            }),
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
        ],
        content: value || "",
        onUpdate: ({ editor }) => {
            const plainText = editor.getText().trim();
            
            onChange(plainText.length === 0 ? "" : editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "tiptap-editor"
            },
        }
    });
    
    React.useEffect(() => {
        if (!editor) return;

        const currentContent = editor.getHTML();
        const isEditorEmpty = editor.getText().trim().length === 0;
        const isValueEmpty = !value || value.trim() === "";

        if (isEditorEmpty && isValueEmpty) return;

        if (currentContent !== value) {
            editor.commands.setContent(
                value || "",
                { emitUpdate: false }
            );
        }

    }, [editor, value]);

    React.useEffect(() => {
        editor?.setEditable(!disabled);
    }, [editor, disabled]);

    if (!editor) return null;

    const toolbarButton = (
        active: boolean,
        action: () => void,
        icon: React.ReactNode,
        label: string
    ) => (
        <Button
        key={label}
        type="button"
        size="icon"
        variant={active ? "secondary" : "ghost"}
        className="h-8 w-8"
        title={label}
        aria-label={label}
        disabled={disabled}
        onClick={action}
        >
        {icon}
        </Button>
    );

    const setLink = () => {
        const previousUrl = editor.getAttributes("link").href;

        const url = window.prompt("Enter URL", previousUrl);

        if (url === null) return;

        if (!url.trim()) {
            editor.chain().focus().unsetLink().run();
            return;
        }

        editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    };

    return (
        <div  className="
            border rounded-lg overflow-hidden

            [&_.tiptap-editor]:min-h-62.5
            [&_.tiptap-editor]:p-4
            [&_.tiptap-editor]:outline-none

            [&_.tiptap-editor_ul]:list-disc
            [&_.tiptap-editor_ul]:pl-6

            [&_.tiptap-editor_ol]:list-decimal
            [&_.tiptap-editor_ol]:pl-6

            [&_.tiptap-editor_li]:my-1

            [&_.tiptap-editor_blockquote]:border-l-4
            [&_.tiptap-editor_blockquote]:border-muted-foreground
            [&_.tiptap-editor_blockquote]:pl-4
            [&_.tiptap-editor_blockquote]:italic
            [&_.tiptap-editor_blockquote]:text-muted-foreground

            [&_.tiptap-editor_a]:text-primary
            [&_.tiptap-editor_a]:underline
            [&_.tiptap-editor_a]:underline-offset-4
            [&_.tiptap-editor_a]:cursor-pointer

            [&_.tiptap-editor_h1]:text-3xl
            [&_.tiptap-editor_h1]:font-bold
            [&_.tiptap-editor_h1]:leading-tight
            [&_.tiptap-editor_h1]:my-4

            [&_.tiptap-editor_h2]:text-2xl
            [&_.tiptap-editor_h2]:font-bold
            [&_.tiptap-editor_h2]:leading-tight
            [&_.tiptap-editor_h2]:my-3

            [&_.tiptap-editor_h3]:text-xl
            [&_.tiptap-editor_h3]:font-semibold
            [&_.tiptap-editor_h3]:leading-tight
            [&_.tiptap-editor_h3]:my-2

            [&_.tiptap-editor_h4]:text-base
            [&_.tiptap-editor_h4]:font-bold
            [&_.tiptap-editor_h4]:my-2

            [&_.tiptap-editor_h5]:text-sm
            [&_.tiptap-editor_h5]:font-bold
            [&_.tiptap-editor_h5]:my-2

            [&_.tiptap-editor_h6]:text-xs
            [&_.tiptap-editor_h6]:font-bold
            [&_.tiptap-editor_h6]:my-2
        ">
        {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 p-2 bg-accent/50 border-b">
                {
                    toolbarButton(
                        editor.isActive("bold"),
                        () => editor.chain().focus().toggleBold().run(),
                        <Bold className="w-4 h-4" />,
                        "Bold"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("italic"),
                        () => editor.chain().focus().toggleItalic().run(),
                        <Italic className="w-4 h-4" />,
                        "Italic"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("strike"),
                        () => editor.chain().focus().toggleStrike().run(),
                        <Strikethrough className="w-4 h-4" />,
                        "Strike"
                    )
                }
                <div className="w-px h-6 bg-border mx-1" />
                {
                    toolbarButton(
                        editor.isActive("heading", { level: 1 }),
                        () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
                        <Heading1 className="w-4 h-4" />,
                        "Heading 1"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("heading", { level: 2 }),
                        () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
                        <Heading2 className="w-4 h-4" />,
                        "Heading 2"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("heading", { level: 3 }),
                        () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
                        <Heading3 className="w-4 h-4" />,
                        "Heading 3"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("heading", { level: 4 }),
                        () => editor.chain().focus().toggleHeading({ level: 4 }).run(),
                        <Heading4 className="w-4 h-4" />,
                        "Heading 4"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("heading", { level: 5 }),
                        () => editor.chain().focus().toggleHeading({ level: 5 }).run(),
                        <Heading5 className="w-4 h-4" />,
                        "Heading 5"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("heading", { level: 6 }),
                        () => editor.chain().focus().toggleHeading({ level: 6 }).run(),
                        <Heading6 className="w-4 h-4" />,
                        "Heading 6"
                    )
                }
                <div className="w-px h-6 bg-border mx-1" />
                {
                    toolbarButton(
                        editor.isActive("bulletList"),
                        () => editor.chain().focus().toggleBulletList().run(),
                        <List className="w-4 h-4" />,
                        "Bullet List"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("orderedList"),
                        () => editor.chain().focus().toggleOrderedList().run(),
                        <ListOrdered className="w-4 h-4" />,
                        "Numbered List"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive("blockquote"),
                        () => editor.chain().focus().toggleBlockquote().run(),
                        <Quote className="w-4 h-4" />,
                        "Blockquote"
                    )
                }
                <div className="w-px h-6 bg-border mx-1" />
                {
                    toolbarButton(
                        editor.isActive({ textAlign: "left" }),
                        () => editor.chain().focus().setTextAlign("left").run(),
                        <AlignLeft className="w-4 h-4" />,
                        "Align Left"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive({ textAlign: "center" }),
                        () => editor.chain().focus().setTextAlign("center").run(),
                        <AlignCenter className="w-4 h-4" />,
                        "Align Center"
                    )
                }
                {
                    toolbarButton(
                        editor.isActive({ textAlign: "right" }),
                        () => editor.chain().focus().setTextAlign("right").run(),
                        <AlignRight className="w-4 h-4" />,
                        "Align Right"
                    )
                }
                <div className="w-px h-6 bg-border mx-1" />
                {
                    toolbarButton(
                        editor.isActive("link"),
                        setLink,
                        <LinkIcon className="w-4 h-4" />,
                        "Add Link"
                    )
                }
                {
                    toolbarButton(
                        false,
                        () => editor.chain().focus().unsetLink().run(),
                        <Unlink className="w-4 h-4" />,
                        "Remove Link"
                    )
                }

                <div className="w-px h-6 bg-border mx-1" />
                {
                    toolbarButton(
                        false,
                        () => editor.chain().focus().undo().run(),
                        <Undo className="w-4 h-4" />,
                        "Undo"
                    )
                }
                {
                    toolbarButton(
                        false,
                        () => editor.chain().focus().redo().run(),
                        <Redo className="w-4 h-4" />,
                        "Redo"
                    )
                }
            </div>
            {/* Editor */}
            <EditorContent editor={editor} />
        </div>
    );
}
