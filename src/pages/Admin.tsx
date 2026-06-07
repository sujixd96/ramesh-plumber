import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Phone, Trash2, MessageSquare, Shield, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import ScrollReveal from "@/components/ScrollReveal";

export default function Admin() {
  const navigate = useNavigate();
  const { user, isLoading, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/login");
    }
  }, [isLoading, isAuthenticated, navigate]);

  // Check admin role
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (!isLoading && isAuthenticated && !isAdmin) {
      navigate("/");
    }
  }, [isLoading, isAuthenticated, isAdmin, navigate]);

  const messagesQuery = trpc.contact.list.useQuery(undefined, {
    enabled: isAdmin,
    retry: false,
  });

  const utils = trpc.useUtils();

  const updateStatusMutation = trpc.contact.updateStatus.useMutation({
    onSuccess: () => {
      utils.contact.list.invalidate();
    },
  });

  const deleteMutation = trpc.contact.delete.useMutation({
    onSuccess: () => {
      utils.contact.list.invalidate();
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1A2744] flex items-center justify-center">
        <div className="text-white/60 font-body">Loading...</div>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const messages = messagesQuery.data || [];
  const newCount = messages.filter((m) => m.status === "new").length;
  const readCount = messages.filter((m) => m.status === "read").length;
  const repliedCount = messages.filter((m) => m.status === "replied").length;

  return (
    <div className="min-h-screen bg-[#1A2744]">
      {/* Admin Header */}
      <div className="bg-[#243352] border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#D4B896]/10 flex items-center justify-center">
                <Shield size={20} className="text-[#D4B896]" />
              </div>
              <div>
                <h1 className="font-display text-xl text-white">Admin Dashboard</h1>
                <p className="text-white/40 text-xs font-body">
                  Logged in as {user?.name || "Admin"}
                </p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 text-white/60 hover:text-white text-sm font-body transition-colors"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
        {/* Stats Cards */}
        <ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-[#243352] rounded-xl p-6 border border-white/5">
              <p className="text-white/40 text-xs font-body uppercase tracking-wider mb-2">Total</p>
              <p className="font-display text-3xl text-white">{messages.length}</p>
            </div>
            <div className="bg-[#243352] rounded-xl p-6 border border-white/5">
              <p className="text-white/40 text-xs font-body uppercase tracking-wider mb-2">New</p>
              <p className="font-display text-3xl text-[#D4B896]">{newCount}</p>
            </div>
            <div className="bg-[#243352] rounded-xl p-6 border border-white/5">
              <p className="text-white/40 text-xs font-body uppercase tracking-wider mb-2">Read</p>
              <p className="font-display text-3xl text-blue-400">{readCount}</p>
            </div>
            <div className="bg-[#243352] rounded-xl p-6 border border-white/5">
              <p className="text-white/40 text-xs font-body uppercase tracking-wider mb-2">Replied</p>
              <p className="font-display text-3xl text-green-400">{repliedCount}</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Messages Table */}
        <ScrollReveal delay={0.1}>
          <div className="bg-[#243352] rounded-xl border border-white/5 overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <h2 className="font-display text-lg text-white">Contact Submissions</h2>
              <button
                onClick={() => messagesQuery.refetch()}
                className="text-white/40 hover:text-white text-sm font-body transition-colors"
              >
                Refresh
              </button>
            </div>

            {messagesQuery.isLoading ? (
              <div className="p-8 text-center text-white/40 font-body">Loading messages...</div>
            ) : messages.length === 0 ? (
              <div className="p-8 text-center text-white/40 font-body">
                <MessageSquare size={32} className="mx-auto mb-3 opacity-30" />
                No submissions yet
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left px-6 py-3 text-white/40 text-xs font-body uppercase tracking-wider">Name</th>
                      <th className="text-left px-6 py-3 text-white/40 text-xs font-body uppercase tracking-wider">Phone</th>
                      <th className="text-left px-6 py-3 text-white/40 text-xs font-body uppercase tracking-wider">Service</th>
                      <th className="text-left px-6 py-3 text-white/40 text-xs font-body uppercase tracking-wider">Message</th>
                      <th className="text-left px-6 py-3 text-white/40 text-xs font-body uppercase tracking-wider">Status</th>
                      <th className="text-left px-6 py-3 text-white/40 text-xs font-body uppercase tracking-wider">Date</th>
                      <th className="text-left px-6 py-3 text-white/40 text-xs font-body uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map((msg) => (
                      <tr key={msg.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 text-white text-sm font-body">{msg.name}</td>
                        <td className="px-6 py-4">
                          <a href={`tel:${msg.phone}`} className="text-[#D4B896] text-sm font-body hover:underline flex items-center gap-1">
                            <Phone size={12} />
                            {msg.phone}
                          </a>
                        </td>
                        <td className="px-6 py-4 text-white/70 text-sm font-body">{msg.serviceRequired}</td>
                        <td className="px-6 py-4 text-white/60 text-sm font-body max-w-[200px] truncate">{msg.message}</td>
                        <td className="px-6 py-4">
                          <select
                            value={msg.status}
                            onChange={(e) =>
                              updateStatusMutation.mutate({
                                id: msg.id,
                                status: e.target.value as "new" | "read" | "replied",
                              })
                            }
                            className="bg-[#1A2744] border border-white/10 rounded px-2 py-1 text-white text-xs font-body focus:outline-none focus:border-[#D4B896]"
                          >
                            <option value="new">New</option>
                            <option value="read">Read</option>
                            <option value="replied">Replied</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-white/40 text-xs font-body">
                          {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : "N/A"}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => {
                              if (confirm("Delete this message?")) {
                                deleteMutation.mutate({ id: msg.id });
                              }
                            }}
                            className="text-red-400/60 hover:text-red-400 transition-colors"
                            aria-label="Delete message"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
