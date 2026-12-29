import { AppHeader } from "@/layout/AppHeader"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ENROLLMENT_PLEDGE,
  PARENT_GUIDE,
  RULES_ACKNOWLEDGEMENT,
  RULES_VERSION,
  SCHOOL_RULES,
} from "../data"

const v2CardClass =
  "gap-0 rounded-[12px] border border-border py-0 shadow-[0_1px_2px_rgba(36,26,18,0.06),0_4px_14px_rgba(36,26,18,0.05)] ring-0"
const v2CardHeaderClass =
  "flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-[14px]"

export default function RulesPage() {
  return (
    <>
      <AppHeader
        title="Rules & regulations"
        sub={`Shichida Myanmar's service rules for students and guardians — ${RULES_VERSION}.`}
      />

      <main className="mx-auto w-full max-w-360 space-y-3.5 px-6 pt-4.5 pb-6">
        {SCHOOL_RULES.map((section) => (
          <Card key={section.id} className={v2CardClass}>
            <CardHeader className={v2CardHeaderClass}>
              <CardTitle className="text-[14.5px] leading-normal font-semibold">
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="px-4 py-4">
              <ol className="m-0 list-decimal space-y-2 pl-5">
                {section.rules.map((rule, index) => (
                  <li key={`${section.id}-${index}`} className="leading-normal">
                    {rule.text}
                    {rule.enforced && (
                      <Badge
                        variant="secondary"
                        className="ml-2 inline-flex h-auto gap-1.5 rounded-[20px] border border-[#c7dbff] bg-brand-blue-soft px-2 py-[2.5px] align-middle text-[11.8px] font-semibold text-[#0d4ebf]"
                      >
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                        In the system · {rule.enforced}
                      </Badge>
                    )}
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        ))}

        <Card className={v2CardClass}>
          <CardHeader className={v2CardHeaderClass}>
            <div>
              <CardTitle className="text-[14.5px] leading-normal font-semibold">
                Guide for parents
              </CardTitle>
              <CardDescription className="mt-0.5 text-[12.5px]">
                From the For New Students sheet
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3.5 px-4 py-4 min-[721px]:grid-cols-2">
            {PARENT_GUIDE.map((guide) => (
              <section key={guide.title}>
                <h3 className="m-0 mb-1.5 text-sm font-semibold">{guide.title}</h3>
                <ul className="m-0 list-disc pl-4.5 text-sm leading-normal">
                  {guide.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ))}
          </CardContent>
        </Card>

        <Card className={v2CardClass}>
          <CardHeader className={v2CardHeaderClass}>
            <CardTitle className="text-[14.5px] leading-normal font-semibold">
              Enrollment Application and Oath
            </CardTitle>
          </CardHeader>
          <CardContent className="px-4 py-4 leading-normal">
            <p className="mt-0">
              <strong>Pledge:</strong> {ENROLLMENT_PLEDGE}
            </p>
            <p className="mb-0">
              <strong>Acknowledgement:</strong> {RULES_ACKNOWLEDGEMENT} Signed with the student&apos;s name, the guardian&apos;s name, signature and date.
            </p>
          </CardContent>
        </Card>
      </main>
    </>
  )
}
