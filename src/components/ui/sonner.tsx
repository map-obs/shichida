import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast !bg-white !text-slate-900 !border !border-gray-100 !shadow-xl !px-4 !py-4 !flex !items-center !gap-4 !w-full !max-w-[420px]",
          title: "!text-[14px] !font-bold !text-slate-900 !m-0",
          description: "!text-[13px] !text-slate-600 !m-0",
          content: "!flex !flex-col !gap-1 !m-0 !p-0",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
