import { useEffect, useRef, useState } from "react";
import { Bell, Menu, X, Check, Clock, Scissors, MessageSquare } from "lucide-react";
import Sidebar from "./Sidebar.jsx";

const mockNotifications = [
  {
    id: 1,
    icon: Scissors,
    iconBg: "bg-primary/20",
    iconColor: "text-primaryLight",
    title: "Novo agendamento",
    desc: "Carlos Silva agendou um corte para 15/09 às 14:30",
    time: "5 min atrás",
    unread: true
  },
  {
    id: 2,
    icon: MessageSquare,
    iconBg: "bg-purple-500/20",
    iconColor: "text-purple-400",
    title: "Mensagem de cliente",
    desc: "João Pedro: 'Posso mudar meu horário para sexta?'",
    time: "20 min atrás",
    unread: true
  },
  {
    id: 3,
    icon: Check,
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    title: "Pagamento recebido",
    desc: "R$ 45,00 de Lucas Oliveira via PIX",
    time: "1h atrás",
    unread: false
  },
  {
    id: 4,
    icon: Clock,
    iconBg: "bg-gold/20",
    iconColor: "text-gold",
    title: "Lembrete",
    desc: "Barbearia abre em 30 minutos",
    time: "2h atrás",
    unread: false
  }
];

export default function Layout({ title, subtitle, children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }
    if (notifOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [notifOpen]);

  const unreadCount = mockNotifications.filter((n) => n.unread).length;

  return (
    <div className="flex min-h-screen">
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 border-r border-white/10 bg-[#04101f]/80 p-4 backdrop-blur-md lg:block ${
          collapsed ? "lg:w-[84px]" : "lg:w-[264px]"
        } transition-all duration-300`}
      >
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="mobile-menu-drawer absolute inset-y-0 left-0 bg-[#04101f] p-4 shadow-2xl">
            <div className="mb-4 flex justify-end">
              <button className="btn btn-ghost px-3 py-2" onClick={() => setMobileOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <Sidebar mobile onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#071A33]/85 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:px-8">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <button className="btn btn-ghost shrink-0 px-2 py-2 lg:hidden" onClick={() => setMobileOpen(true)}>
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate font-display text-lg font-bold text-white sm:text-2xl md:text-3xl">
                  {title}
                </h1>
                {subtitle ? (
                  <p className="mt-0.5 truncate text-xs capitalize text-muted sm:mt-1 sm:text-sm">{subtitle}</p>
                ) : null}
              </div>
            </div>

            <div className="relative flex shrink-0 items-center gap-2 sm:gap-3" ref={notifRef}>
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10 sm:p-2.5"
              >
                <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                {unreadCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white ring-2 ring-[#071A33] sm:right-0 sm:top-0">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full z-50 mt-2 w-[calc(100vw-1.5rem)] max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#0b2447]/95 shadow-2xl backdrop-blur-xl sm:w-96">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                    <h3 className="font-display text-sm font-semibold text-white">Notificações</h3>
                    {unreadCount > 0 && (
                      <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-semibold text-primaryLight">
                        {unreadCount} nova{unreadCount > 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {mockNotifications.map((n) => {
                      const Icon = n.icon;
                      return (
                        <div
                          key={n.id}
                          className={`flex items-start gap-3 border-b border-white/5 px-4 py-3 transition hover:bg-white/5 ${
                            n.unread ? "bg-primary/5" : ""
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${n.iconBg}`}
                          >
                            <Icon className={`h-4 w-4 ${n.iconColor}`} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="truncate text-sm font-semibold text-white">{n.title}</p>
                              {n.unread && <span className="h-2 w-2 shrink-0 rounded-full bg-primaryLight" />}
                            </div>
                            <p className="mt-0.5 truncate text-xs text-muted">{n.desc}</p>
                            <p className="mt-1 text-[11px] text-slate-500">{n.time}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="border-t border-white/10 px-4 py-2.5">
                    <button className="w-full rounded-xl py-2 text-center text-xs font-semibold text-primaryLight transition hover:bg-white/5">
                      Ver todas as notificações
                    </button>
                  </div>
                </div>
              )}

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#1a63d4] to-[#8b5cf6] font-display text-sm font-bold text-white shadow-[0_6px_14px_rgba(17,85,204,0.4)] sm:h-10 sm:w-10 sm:text-base">
                J
              </div>
            </div>
          </div>
        </header>

        <main className="fade-up flex-1 px-3 py-4 sm:px-4 sm:py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
