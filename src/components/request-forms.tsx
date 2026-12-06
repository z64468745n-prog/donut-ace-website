import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Minus,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";
import { inquirySchema, cateringSchema, donutChoices } from "@/lib/inquiry-schema";
import { orderSummary, cateringSummary, preparedEmail } from "@/lib/request-preparation";

function useDraft(key: string, selection?: string) {
  const ref = useRef<HTMLFormElement>(null);
  const [draftStatus, setDraftStatus] = useState("");
  useEffect(() => {
    const form = ref.current;
    if (!form) return;
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) || "null");
      if (saved && typeof saved === "object") {
        for (const [name, value] of Object.entries(saved)) {
          const field = form.elements.namedItem(name);
          if (
            (field instanceof HTMLInputElement ||
              field instanceof HTMLSelectElement ||
              field instanceof HTMLTextAreaElement) &&
            typeof value === "string"
          )
            field.value = value;
        }
        setDraftStatus("Draft restored on this device.");
      }
    } catch {
      setDraftStatus("Draft saving is unavailable on this device.");
    }
    const field = form.elements.namedItem("donut");
    if (
      selection &&
      field instanceof HTMLSelectElement &&
      donutChoices.some((v) => v === selection)
    )
      field.value = selection;
  }, [key, selection]);
  function save() {
    if (!ref.current) return;
    try {
      localStorage.setItem(key, JSON.stringify(Object.fromEntries(new FormData(ref.current))));
      setDraftStatus("Draft saved on this device only.");
    } catch {
      setDraftStatus("Draft saving is unavailable on this device.");
    }
  }
  function clear() {
    try {
      localStorage.removeItem(key);
    } catch {
      /* Storage can be disabled in Safari. */
    }
    ref.current?.reset();
    setDraftStatus("Draft cleared.");
  }
  return { ref, save, clear, draftStatus };
}
function Field({
  name,
  label,
  errors,
  children,
  full = false,
}: {
  name: string;
  label: string;
  errors: Record<string, string>;
  children: ReactNode;
  full?: boolean;
}) {
  return (
    <div className={`field ${full ? "form-full" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      {errors[name] && (
        <span className="field-error" id={`${name}-error`}>
          {errors[name]}
        </span>
      )}
    </div>
  );
}
function Prepared({ summary, event, edit }: { summary: string; event: boolean; edit: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div className="success-panel" role="status" ref={ref} tabIndex={-1}>
      <CheckCircle2 className="mb-3 size-6 text-primary" aria-hidden="true" />
      <h3>{event ? "Inquiry prepared" : "Order request prepared"}</h3>
      <p className="mt-3 font-semibold">
        {event
          ? "Nothing has been sent or booked."
          : "This request has NOT been sent, accepted, paid for or confirmed."}
      </p>
      <p>
        Contact Donut Ace directly. Availability, pricing and arrangements require direct
        confirmation.
      </p>
      <pre className="request-summary">{summary}</pre>
      <div className="contact-actions">
        <Button asChild variant="bakery">
          <a
            href={preparedEmail(event ? "Catering & Events inquiry" : "Order request", summary)}
            target="_top"
          >
            <Mail />
            Email {event ? "inquiry" : "request"}
          </a>
        </Button>
        <Button asChild variant="bakeryOutline">
          <a href={business.phoneUrl} target="_top">
            <Phone />
            Call
          </a>
        </Button>
        <Button variant="ghost" onClick={edit}>
          Edit {event ? "inquiry" : "request"}
        </Button>
      </div>
    </div>
  );
}
export function RequestForm({ event = false, selection }: { event?: boolean; selection?: string }) {
  const draft = useDraft(event ? "donut-ace-event-draft" : "donut-ace-order-draft", selection);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [summary, setSummary] = useState("");
  const [preparing, setPreparing] = useState(false);
  const prefix = event ? "event_" : "";
  // DOM IDs are unique between the two forms; names remain schema keys.
  const input = (name: string) => ({
    id: prefix + name,
    name,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${prefix}${name}-error` : undefined,
  });
  const field = (name: string, label: string, child: ReactNode, full = false) => (
    <Field
      name={prefix + name}
      label={label}
      errors={Object.fromEntries(
        Object.entries(errors).map(([key, value]) => [prefix + key, value]),
      )}
      full={full}
    >
      {child}
    </Field>
  );
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPreparing(true);
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const result = event ? cateringSchema.safeParse(raw) : inquirySchema.safeParse(raw);
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      setPreparing(false);
      const first = Object.keys(next)[0];
      if (first) {
        const control = e.currentTarget.elements.namedItem(first);
        if (control instanceof HTMLElement) control.focus();
      }
      return;
    }
    setErrors({});
    draft.save();
    if (event) setSummary(cateringSummary(cateringSchema.parse(raw)));
    else setSummary(orderSummary(inquirySchema.parse(raw)));
    setPreparing(false);
  }
  function step(delta: number) {
    const control = draft.ref.current?.elements.namedItem("quantity");
    if (!(control instanceof HTMLInputElement)) return;
    const current = Number(control.value);
    control.value = String(
      Math.max(1, Math.min(999, (Number.isFinite(current) ? current : 1) + delta)),
    );
    draft.save();
  }
  return (
    <div className="order-form" id={event ? "catering" : "order"}>
      <h2>{event ? "Catering & Events" : "Request an order"}</h2>
      <p className="section-subtitle">
        {event
          ? "Tell Donut Ace about your event. Dates, quantities and arrangements must be confirmed directly."
          : "Ask about flavours, specials or a box order. Prices and availability must be confirmed directly."}
      </p>
      {summary && <Prepared summary={summary} event={event} edit={() => setSummary("")} />}
      <form ref={draft.ref} onSubmit={prepare} onChange={draft.save} noValidate hidden={!!summary}>
        {Object.keys(errors).length > 0 && (
          <div className="form-error-summary" role="alert">
            <AlertCircle aria-hidden="true" />
            <span>
              Please fix{" "}
              {Object.keys(errors).length === 1
                ? "1 field"
                : `${Object.keys(errors).length} fields`}{" "}
              below before preparing your {event ? "inquiry" : "request"}.
            </span>
          </div>
        )}
        <div className="form-grid">
          {field(
            "customer_name",
            "Your name *",
            <input {...input("customer_name")} autoComplete="name" maxLength={100} required />,
          )}
          {field(
            "phone",
            event ? "Phone (or email below)" : "Phone number *",
            <input
              {...input("phone")}
              type="tel"
              autoComplete="tel"
              maxLength={30}
              required={!event}
            />,
          )}
          {event ? (
            <>
              {field(
                "email",
                "Email (or phone above)",
                <input {...input("email")} type="email" autoComplete="email" maxLength={254} />,
              )}
              {field(
                "event_date",
                "Event date *",
                <input {...input("event_date")} type="date" required />,
              )}
              {field(
                "event_type",
                "Event type *",
                <input {...input("event_type")} maxLength={100} required />,
              )}
              {field(
                "estimate",
                "Estimated guests / quantity *",
                <input {...input("estimate")} maxLength={100} required />,
              )}
            </>
          ) : (
            <>
              {field(
                "donut",
                "Item selection *",
                <select
                  {...input("donut")}
                  defaultValue={
                    selection && donutChoices.some((v) => v === selection) ? selection : ""
                  }
                  required
                >
                  <option value="" disabled>
                    Choose an item
                  </option>
                  {donutChoices.map((choice) => (
                    <option key={choice}>{choice}</option>
                  ))}
                </select>,
              )}
              {field(
                "quantity",
                "Quantity requested *",
                <div className="quantity-control">
                  <Button
                    type="button"
                    variant="bakeryOutline"
                    size="icon"
                    aria-label="Decrease quantity"
                    title="Decrease quantity"
                    onClick={() => step(-1)}
                  >
                    <Minus />
                  </Button>
                  <input
                    {...input("quantity")}
                    type="number"
                    min={1}
                    max={999}
                    step={1}
                    defaultValue={6}
                    required
                  />
                  <Button
                    type="button"
                    variant="bakeryOutline"
                    size="icon"
                    aria-label="Increase quantity"
                    title="Increase quantity"
                    onClick={() => step(1)}
                  >
                    <Plus />
                  </Button>
                </div>,
              )}
              <input type="hidden" name="website" value="" />
            </>
          )}
          {field(
            "instructions",
            event ? "Notes (optional)" : "Special instructions (optional)",
            <textarea
              {...input("instructions")}
              rows={4}
              maxLength={1000}
              placeholder="Preferred date, allergies, or anything else to discuss…"
            />,
            true,
          )}
          <div className="form-full">
            <p className="section-subtitle" aria-live="polite">
              {draft.draftStatus}
            </p>
            <p className="mb-5 text-xs leading-6 text-muted-foreground">
              Nothing is sent by this website. Your draft stays on this device. Confirm ingredients
              and allergy suitability with Donut Ace before ordering.
            </p>
            <div className="contact-actions">
              <Button
                variant="bakery"
                size="lg"
                type="submit"
                disabled={preparing}
                aria-busy={preparing}
              >
                {preparing ? (
                  <Loader2 className="animate-spin" aria-hidden="true" />
                ) : (
                  <ShoppingBag />
                )}
                {preparing ? "Preparing…" : event ? "Prepare inquiry" : "Prepare order request"}
              </Button>
              <Button
                variant="ghost"
                type="button"
                onClick={() => {
                  draft.clear();
                  setErrors({});
                }}
              >
                Clear draft
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}