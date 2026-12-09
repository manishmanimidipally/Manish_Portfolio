import { ArrowDown, ArrowRight } from 'lucide-react';
import { ArchitectureDiagramType } from '../types/portfolio';

interface ArchitectureDiagramProps {
  type: ArchitectureDiagramType;
  compact?: boolean;
}

export function ArchitectureDiagram({ type, compact = false }: ArchitectureDiagramProps) {
  return (
    <div
      className={`rounded-lg border border-brown-border bg-card ${
        compact ? 'p-3.5' : 'p-5 sm:p-6'
      }`}
    >
      <div className="mb-3 flex items-center justify-between border-b border-hairline pb-2">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-espresso-subtle">
          Architecture Diagram
        </span>
        <span className="font-mono text-[11px] font-semibold text-brown-dark">
          {type === 'train-fullstack' && 'Full-Stack Spring Boot + React'}
          {type === 'hotel-api' && '4-Layer Spring Boot'}
          {type === 'event-jdbc' && '3-Layer Core Java + DAO'}
          {type === 'breast-cancer-ml' && '3-Level Stacking Ensemble'}
        </span>
      </div>

      {type === 'train-fullstack' && (
        <div className="space-y-2.5 font-mono text-xs">
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-brown-border bg-sand px-3 py-2 text-center">
              <div className="font-semibold text-espresso">React 18 + Vite</div>
              <div className="text-[11px] text-espresso-subtle">
                AWS Amplify · Passenger &amp; Admin UI
              </div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-brown sm:rotate-0" />
            <div className="flex-1 rounded-md border border-sage-border bg-sage-soft px-3 py-2 text-center">
              <div className="font-semibold text-sage-darker">Spring Security + JWT</div>
              <div className="text-[11px] text-espresso-muted">9 REST Controllers</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowDown className="h-3.5 w-3.5 text-espresso-subtle" />
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-brown-border bg-sand px-3 py-2 text-center">
              <div className="font-semibold text-espresso">16 Services · Locking</div>
              <div className="text-[11px] text-espresso-subtle">
                PESSIMISTIC_WRITE · FIFO Waitlist
              </div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-espresso-subtle sm:rotate-0" />
            <div className="flex-1 rounded-md border border-brown-border bg-brown-soft px-3 py-2 text-center">
              <div className="font-semibold text-brown-dark">MySQL 8 + Spring Data JPA</div>
              <div className="text-[11px] text-espresso-muted">16 Normalized Entities</div>
            </div>
          </div>

          <div className="rounded-md border border-dashed border-brown-border bg-sand/70 px-3 py-1.5 text-center text-[11px] text-espresso-subtle">
            Cross-Cutting: <span className="font-semibold text-espresso">OpenAPI / Swagger UI</span>{' '}
            · @RestControllerAdvice · PDF E-Tickets
          </div>
        </div>
      )}

      {type === 'hotel-api' && (
        <div className="space-y-2.5 font-mono text-xs">
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-brown-border bg-sand px-3 py-2 text-center">
              <div className="font-semibold text-espresso">Controller Layer</div>
              <div className="text-[11px] text-espresso-subtle">
                RoomController · BookingController
              </div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-brown sm:rotate-0" />
            <div className="flex-1 rounded-md border border-brown-border bg-brown-soft px-3 py-2 text-center">
              <div className="font-semibold text-brown-dark">Service Layer</div>
              <div className="text-[11px] text-espresso-muted">
                @Transactional · Overlap Check
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowDown className="h-3.5 w-3.5 text-espresso-subtle" />
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-brown-border bg-sand px-3 py-2 text-center">
              <div className="font-semibold text-espresso">Spring Data JPA</div>
              <div className="text-[11px] text-espresso-subtle">
                RoomRepository · BookingRepository
              </div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-espresso-subtle sm:rotate-0" />
            <div className="flex-1 rounded-md border border-sage-border bg-sage-soft px-3 py-2 text-center">
              <div className="font-semibold text-sage-darker">MySQL 8 + Hibernate</div>
              <div className="text-[11px] text-espresso-muted">Room &amp; Booking Entities</div>
            </div>
          </div>

          <div className="rounded-md border border-dashed border-brown-border bg-sand/70 px-3 py-1.5 text-center text-[11px] text-espresso-subtle">
            Cross-Cutting: <span className="font-semibold text-espresso">@ControllerAdvice GlobalExceptionHandler</span> · DTO Contracts
          </div>
        </div>
      )}

      {type === 'event-jdbc' && (
        <div className="space-y-2.5 font-mono text-xs">
          <div className={`grid gap-2 ${compact ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
            <div className="min-w-0 rounded-md border border-brown-border bg-sand px-2.5 py-2 text-center">
              <div className="font-semibold text-espresso">Main / CLI</div>
              <div className="text-[11px] text-espresso-subtle">5 Core Workflows</div>
            </div>
            <div className="min-w-0 rounded-md border border-brown-border bg-brown-soft px-2.5 py-2 text-center">
              <div className="font-semibold text-brown-dark">Service Layer</div>
              <div className="text-[11px] text-espresso-muted">
                User · Event · Booking
              </div>
            </div>
            <div className="min-w-0 rounded-md border border-brown-border bg-sand px-2.5 py-2 text-center">
              <div className="font-semibold text-espresso">DAO / DAOImpl</div>
              <div className="break-words text-[11px] text-espresso-subtle">PreparedStatement</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowDown className="h-3.5 w-3.5 text-espresso-subtle" />
          </div>

          <div className="rounded-md border border-sage-border bg-sage-soft px-3 py-2 text-center">
            <div className="font-semibold text-sage-darker">
              MySQL Relational Schema (6 FK-Linked Tables)
            </div>
            <div className="mt-0.5 text-[11px] text-espresso-muted">
              users · admins · events · seats · bookings · payments
            </div>
          </div>
        </div>
      )}

      {type === 'breast-cancer-ml' && (
        <div className="space-y-2.5 font-mono text-xs">
          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-brown-border bg-sand px-2.5 py-2 text-center">
              <div className="font-semibold text-espresso">Preprocessing</div>
              <div className="text-[11px] text-espresso-subtle">StandardScaler + SMOTE</div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-sage-dark sm:rotate-0" />
            <div className="flex-1 rounded-md border border-sage-border bg-sage-soft px-2.5 py-2 text-center">
              <div className="font-semibold text-sage-darker">Level 1 Base (4)</div>
              <div className="text-[11px] text-espresso-muted">LR · SVM · KNN · RF</div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <ArrowDown className="h-3.5 w-3.5 text-espresso-subtle" />
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
            <div className="flex-1 rounded-md border border-brown-border bg-sand px-2.5 py-2 text-center">
              <div className="font-semibold text-espresso">Level 2 Meta (2)</div>
              <div className="text-[11px] text-espresso-subtle">LR · Gradient Boosting</div>
            </div>
            <ArrowRight className="mx-auto h-3.5 w-3.5 shrink-0 rotate-90 text-espresso-subtle sm:rotate-0" />
            <div className="flex-1 rounded-md border border-brown-border bg-brown-soft px-2.5 py-2 text-center">
              <div className="font-semibold text-brown-dark">Level 3 Output</div>
              <div className="text-[11px] text-espresso-muted">97.5% CV · 0.99 AUC</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
