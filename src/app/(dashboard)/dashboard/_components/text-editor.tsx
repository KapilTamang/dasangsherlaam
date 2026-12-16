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
        content: value || "<p></p>",
        onUpdate: ({ editor }) => {
            const plainText = editor.getText().trim();
            onChange(plainText.length === 0 ? "" : editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "min-h-[250px] w-full outline-none px-4 py-3 prose prose-sm dark:prose-invert max-w-none focus:outline-none",
            },
        },
    });
    
    React.useEffect(() => {
        if (!editor) return;

        const currentContent = editor.getHTML();
        const isEditorEmpty = editor.getText().trim().length === 0;
        const isValueEmpty = !value || value.trim() === "";

        if (isEditorEmpty && isValueEmpty) return;

        if (currentContent !== value) {
            editor.commands.setContent(
                value || "<p></p>",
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
        <div className="border rounded-lg overflow-hidden">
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
