'use client';
import { useEffect, useState } from 'react';

const HOURS = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
const SLOT_W = 130;
const RADIO_W = 180;

export default function Home() {
  const [radios, setRadios] = useState<any[]>([]);
  const [programas, setProgramas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentHour, setCurrentHour] = useState(new Date().getHours());
  const [currentMin, setCurrentMin] = useState(new Date().getMinutes());

  useEffect(() => {
    fetch('/api/radios')
      .then((r) => r.json())
      .then((data) => {
        setRadios(data.radios || []);
        setProgramas(data.programas || []);
        setLoading(false);
      });
    const interval = setInterval(() => {
      setCurrentHour(new Date().getHours());
      setCurrentMin(new Date().getMinutes());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const getProgramas = (radioId: string) =>
    programas
      .filter((p) => p.fields.radio_id === radioId)
      .filter((p) => p.fields.dias !== 'Sábado-Domingo')
      .sort((a, b) => a.fields.hora_inicio.localeCompare(b.fields.hora_inicio));

  const timeToSlot = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return (h - 6) * SLOT_W + (m / 60) * SLOT_W;
  };

  const slotWidth = (inicio: string, fin: string) => {
    const [h1, m1] = inicio.split(':').map(Number);
    const [h2, m2] = fin.split(':').map(Number);
    const mins = h2 * 60 + m2 - (h1 * 60 + m1);
    return (mins / 60) * SLOT_W;
  };

  const isOnAir = (inicio: string, fin: string) => {
    const now = currentHour * 60 + currentMin;
    const [h1, m1] = inicio.split(':').map(Number);
    const [h2, m2] = fin.split(':').map(Number);
    return now >= h1 * 60 + m1 && now < h2 * 60 + m2;
  };

  const nowLeft =
    RADIO_W + (((currentHour - 6) * 60 + currentMin) / 60) * SLOT_W;

  if (loading)
    return (
      <div
        style={{
          background: '#0a0a0f',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#e8e8f0',
          fontFamily: 'monospace',
          fontSize: '14px',
        }}
      >
        Cargando radios...
      </div>
    );

  return (
    <div
      style={{
        background: '#0a0a0f',
        minHeight: '100vh',
        fontFamily: 'monospace',
        color: '#e8e8f0',
      }}
    >
      {/* HEADER */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          background: '#0a0a0f',
          borderBottom: '1px solid #2a2a3e',
          padding: '0 24px',
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: '#ff3c3c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                background: 'white',
                borderRadius: '50%',
              }}
            />
          </div>
          <div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 13,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              Guía de Radios
            </div>
            <div
              style={{ fontSize: 10, color: '#6b6b88', letterSpacing: '0.1em' }}
            >
              Región Metropolitana · Santiago
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,60,60,0.15)',
            border: '1px solid rgba(255,60,60,0.4)',
            borderRadius: 4,
            padding: '5px 10px',
            fontSize: 10,
            color: '#ff3c3c',
            letterSpacing: '0.15em',
          }}
        >
          <div
            style={{
              width: 6,
              height: 6,
              background: '#ff3c3c',
              borderRadius: '50%',
            }}
          />
          EN VIVO
        </div>
      </div>

      {/* GRID */}
      <div
        style={{
          overflowX: 'auto',
          overflowY: 'auto',
          maxHeight: 'calc(100vh - 56px)',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: RADIO_W + HOURS.length * SLOT_W,
          }}
        >
          {/* TIME HEADER */}
          <div
            style={{
              display: 'flex',
              position: 'sticky',
              top: 0,
              zIndex: 50,
              background: '#0a0a0f',
              borderBottom: '1px solid #2a2a3e',
            }}
          >
            <div
              style={{
                width: RADIO_W,
                minWidth: RADIO_W,
                padding: '0 16px',
                height: 36,
                display: 'flex',
                alignItems: 'center',
                fontSize: 9,
                color: '#6b6b88',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                position: 'sticky',
                left: 0,
                background: '#0a0a0f',
                zIndex: 60,
                borderRight: '2px solid #2a2a3e',
              }}
            >
              RADIO / HORA
            </div>
            {HOURS.map((h) => (
              <div
                key={h}
                style={{
                  width: SLOT_W,
                  minWidth: SLOT_W,
                  height: 36,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRight: '1px solid #2a2a3e',
                  fontSize: 11,
                  color: h === currentHour ? '#ff8c00' : '#6b6b88',
                }}
              >
                <span
                  style={{
                    fontWeight: 600,
                    color: h === currentHour ? '#ff8c00' : '#e8e8f0',
                  }}
                >
                  {String(h).padStart(2, '0')}
                </span>
                <span style={{ fontSize: 9, marginLeft: 1, color: '#6b6b88' }}>
                  :00
                </span>
              </div>
            ))}
          </div>

          {/* NOW LINE */}
          {currentHour >= 6 && currentHour <= 21 && (
            <div
              style={{
                position: 'absolute',
                top: 36,
                bottom: 0,
                left: nowLeft,
                width: 2,
                background: '#ff3c3c',
                zIndex: 40,
                boxShadow: '0 0 8px rgba(255,60,60,0.6)',
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 4,
                  fontSize: 8,
                  color: '#ff3c3c',
                  letterSpacing: '0.1em',
                  background: '#0a0a0f',
                  padding: '2px 4px',
                  whiteSpace: 'nowrap',
                }}
              >
                AHORA
              </div>
            </div>
          )}

          {/* RADIO ROWS */}
          {radios.map((radio) => {
            const progs = getProgramas(radio.fields.id);
            return (
              <div
                key={radio.id}
                style={{
                  display: 'flex',
                  borderBottom: '1px solid #2a2a3e',
                  height: 88,
                }}
              >
                {/* RADIO NAME */}
                <div
                  style={{
                    width: RADIO_W,
                    minWidth: RADIO_W,
                    position: 'sticky',
                    left: 0,
                    zIndex: 30,
                    background: '#111118',
                    borderRight: '2px solid #2a2a3e',
                    padding: '10px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    gap: 3,
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      color: '#ff8c00',
                      fontWeight: 600,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {radio.fields.frecuencia} {radio.fields.banda}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: '#e8e8f0',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {radio.fields.nombre}
                  </div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 2 }}>
                    <button
                      onClick={() =>
                        window.open(radio.fields.stream_url, '_blank')
                      }
                      style={{
                        padding: '2px 7px',
                        borderRadius: 3,
                        fontSize: 8,
                        fontWeight: 700,
                        cursor: 'pointer',
                        border: '1px solid rgba(0,229,160,0.3)',
                        background: 'rgba(0,229,160,0.12)',
                        color: '#00e5a0',
                        letterSpacing: '0.08em',
                      }}
                    >
                      ▶ AUDIO
                    </button>
                    {radio.fields.tiene_camara && (
                      <button
                        onClick={() =>
                          window.open(
                            radio.fields.youtube_live_url ||
                              radio.fields.stream_url,
                            '_blank'
                          )
                        }
                        style={{
                          padding: '2px 7px',
                          borderRadius: 3,
                          fontSize: 8,
                          fontWeight: 700,
                          cursor: 'pointer',
                          border: '1px solid rgba(60,158,255,0.3)',
                          background: 'rgba(60,158,255,0.12)',
                          color: '#3c9eff',
                          letterSpacing: '0.08em',
                        }}
                      >
                        📹
                      </button>
                    )}
                  </div>
                </div>

                {/* PROGRAMS */}
                <div
                  style={{
                    position: 'relative',
                    width: HOURS.length * SLOT_W,
                    minWidth: HOURS.length * SLOT_W,
                  }}
                >
                  {/* hour grid lines */}
                  {HOURS.map((h) => (
                    <div
                      key={h}
                      style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        left: (h - 6) * SLOT_W,
                        width: 1,
                        background: '#1a1a26',
                      }}
                    />
                  ))}
                  {progs.map((prog) => {
                    const left = timeToSlot(prog.fields.hora_inicio);
                    const width = Math.max(
                      slotWidth(prog.fields.hora_inicio, prog.fields.hora_fin) -
                        2,
                      40
                    );
                    const onAir = isOnAir(
                      prog.fields.hora_inicio,
                      prog.fields.hora_fin
                    );
                    return (
                      <div
                        key={prog.id}
                        style={{
                          position: 'absolute',
                          left: left + 1,
                          top: 1,
                          width: width,
                          bottom: 1,
                          background: onAir ? 'rgba(255,140,0,0.1)' : '#111118',
                          borderTop: onAir
                            ? '2px solid #ff8c00'
                            : '1px solid #2a2a3e',
                          borderRight: '1px solid #2a2a3e',
                          borderBottom: '1px solid #2a2a3e',
                          borderLeft: onAir ? 'none' : '1px solid #2a2a3e',
                          padding: '6px 8px',
                          overflow: 'hidden',
                          cursor: 'pointer',
                          borderRadius: onAir ? '0 3px 3px 0' : 3,
                        }}
                      >
                        {onAir && (
                          <div
                            style={{
                              position: 'absolute',
                              top: 4,
                              right: 4,
                              background: '#ff8c00',
                              color: '#0a0a0f',
                              fontSize: 7,
                              fontWeight: 700,
                              padding: '1px 4px',
                              borderRadius: 2,
                              letterSpacing: '0.1em',
                            }}
                          >
                            AL AIRE
                          </div>
                        )}
                        <div
                          style={{
                            fontSize: 8,
                            color: '#6b6b88',
                            marginBottom: 2,
                          }}
                        >
                          {prog.fields.hora_inicio}–{prog.fields.hora_fin}
                        </div>
                        <div
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            color: '#e8e8f0',
                            lineHeight: 1.3,
                            overflow: 'hidden',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                          }}
                        >
                          {prog.fields.programa}
                        </div>
                        <div
                          style={{
                            fontSize: 8,
                            color: '#6b6b88',
                            marginTop: 2,
                            overflow: 'hidden',
                            whiteSpace: 'nowrap',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {prog.fields.conductor}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
