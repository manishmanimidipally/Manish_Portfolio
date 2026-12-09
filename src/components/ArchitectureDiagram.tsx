import { ArrowDown, ArrowRight } from 'lucide-react';
import { ArchitectureDiagramType } from '../types/portfolio';

interface ArchitectureDiagramProps {
  type: ArchitectureDiagramType;
  compact?: boolean;
}

export function ArchitectureDiagram({ type, compact = false }: ArchitectureDiagramProps) {
  return (
    <div
      className={`rounded-lg border border-hairline bg-paper ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-subtle">
          Architecture Diagram
        </span>
        <span className="font-mono text-[11px] font-semibold text-teal">
          {type === 'train-fullstack' && 'Full-Stack Spring Boot + React'}
          {type === 'hotel-api' && '4-Layer Spring Boot'}
          {type === 'event-jdbc' && '3-Layer Core Java + DAO'}
          {type === 'breast-cancer-ml' && '3-Level Stacking Ensemble'}
        </span>
      </div>

      {type === 'train-fullstack' && (
        <div className="space-y-2.5 font-mono text-xs">
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-hairline bg-surface px-3 py-2 text-center">
              <div className="font-semibold text-charcoal">React 18 + Vite</div>
              <div className="text-[11px] text-ink-subtle">
                AWS Amplify · Passenger &amp; Admin UI
              </div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-teal sm:rotate-0" />
            <div className="flex-1 rounded-md border border-teal-border bg-teal-soft px-3 py-2 text-center">
              <div className="font-semibold text-teal">Spring Security + JWT</div>
              <div className="text-[11px] text-ink-muted">9 REST Controllers</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowDown className="h-3.5 w-3.5 text-ink-subtle" />
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-hairline bg-surface px-3 py-2 text-center">
              <div className="font-semibold text-charcoal">16 Services · Locking</div>
              <div className="text-[11px] text-ink-subtle">
                PESSIMISTIC_WRITE · FIFO Waitlist
              </div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-ink-subtle sm:rotate-0" />
            <div className="flex-1 rounded-md border border-navy-border bg-navy-soft px-3 py-2 text-center">
              <div className="font-semibold text-navy">MySQL 8 + Spring Data JPA</div>
              <div className="text-[11px] text-ink-muted">16 Normalized Entities</div>
            </div>
          </div>

          <div className="rounded-md border border-dashed border-hairline bg-surface/80 px-3 py-1.5 text-center text-[11px] text-ink-subtle">
            Cross-Cutting: <span className="font-medium text-charcoal">OpenAPI / Swagger UI</span>{' '}
            · @RestControllerAdvice · PDF E-Tickets
          </div>
        </div>
      )}

      {type === 'hotel-api' && (
        <div className="space-y-2.5 font-mono text-xs">
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-hairline bg-surface px-3 py-2 text-center">
              <div className="font-semibold text-charcoal">Controller Layer</div>
              <div className="text-[11px] text-ink-subtle">
                RoomController · BookingController
              </div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-navy sm:rotate-0" />
            <div className="flex-1 rounded-md border border-navy-border bg-navy-soft px-3 py-2 text-center">
              <div className="font-semibold text-navy">Service Layer</div>
              <div className="text-[11px] text-ink-muted">
                @Transactional · Overlap Check
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowDown className="h-3.5 w-3.5 text-ink-subtle" />
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-hairline bg-surface px-3 py-2 text-center">
              <div className="font-semibold text-charcoal">Spring Data JPA</div>
              <div className="text-[11px] text-ink-subtle">
                RoomRepository · BookingRepository
              </div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-ink-subtle sm:rotate-0" />
            <div className="flex-1 rounded-md border border-hairline bg-stone px-3 py-2 text-center">
              <div className="font-semibold text-charcoal">MySQL 8 + Hibernate</div>
              <div className="text-[11px] text-ink-subtle">Room &amp; Booking Entities</div>
            </div>
          </div>

          <div className="rounded-md border border-dashed border-hairline bg-surface/80 px-3 py-1.5 text-center text-[11px] text-ink-subtle">
            Cross-Cutting: <span className="font-medium text-charcoal">@ControllerAdvice GlobalExceptionHandler</span> · DTO Contracts
          </div>
        </div>
      )}

      {type === 'event-jdbc' && (
        <div className="space-y-2.5 font-mono text-xs">
          <div className={`grid gap-2 ${compact ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
            <div className="min-w-0 rounded-md border border-hairline bg-surface px-2.5 py-2 text-center">
              <div className="font-semibold text-charcoal">Main / CLI</div>
              <div className="text-[11px] text-ink-subtle">5 Core Workflows</div>
            </div>
            <div className="min-w-0 rounded-md border border-terracotta-border bg-terracotta-soft px-2.5 py-2 text-center">
              <div className="font-semibold text-terracotta">Service Layer</div>
              <div className="text-[11px] text-ink-muted">
                User · Event · Booking
              </div>
            </div>
            <div className="min-w-0 rounded-md border border-hairline bg-surface px-2.5 py-2 text-center">
              <div className="font-semibold text-charcoal">DAO / DAOImpl</div>
              <div className="break-words text-[11px] text-ink-subtle">PreparedStatement</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowDown className="h-3.5 w-3.5 text-ink-subtle" />
          </div>

          <div className="rounded-md border border-hairline bg-stone px-3 py-2 text-center">
            <div className="font-semibold text-charcoal">
              MySQL Relational Schema (6 FK-Linked Tables)
            </div>
            <div className="mt-0.5 text-[11px] text-ink-subtle">
              users · admins · events · seats · bookings · payments
            </div>
          </div>
        </div>
      )}

      {type === 'breast-cancer-ml' && (
        <div className="space-y-2.5 font-mono text-xs">
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-hairline bg-surface px-2.5 py-2 text-center">
              <div className="font-semibold text-charcoal">Preprocessing</div>
              <div className="text-[11px] text-ink-subtle">StandardScaler + SMOTE</div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-lavender sm:rotate-0" />
            <div className="flex-1 rounded-md border border-lavender-border bg-lavender-soft px-2.5 py-2 text-center">
              <div className="font-semibold text-lavender">Level 1 Base (4)</div>
              <div className="text-[11px] text-ink-muted">LR · SVM · KNN · RF</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowDown className="h-3.5 w-3.5 text-ink-subtle" />
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-hairline bg-surface px-2.5 py-2 text-center">
              <div className="font-semibold text-charcoal">Level 2 Meta (2)</div>
              <div className="text-[11px] text-ink-subtle">LR · Gradient Boosting</div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-ink-subtle sm:rotate-0" />
            <div className="flex-1 rounded-md border border-hairline bg-stone px-2.5 py-2 text-center">
              <div className="font-semibold text-charcoal">Level 3 Output</div>
              <div className="text-[11px] text-ink-subtle">97.5% CV · 0.99 AUC</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
