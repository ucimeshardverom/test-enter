import { useState } from 'react'
import { Users, Mail, Upload, FileText, ChevronRight, Plus, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react'
import PageHeader from '../../components/shared/PageHeader'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import BadgePill from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'

interface MockStudent {
  id: string
  name: string
  email: string
  gdprUploaded: boolean
  gdprFileName: string | null
}

interface MockClassroom {
  id: string
  name: string
  grade: string
  studentCount: number
  students: MockStudent[]
}

const mockClassrooms: MockClassroom[] = [
  {
    id: 'cl1',
    name: '8.A — Informatika',
    grade: '8. ročník',
    studentCount: 5,
    students: [
      { id: 's1', name: 'Ján Malý', email: 'jan.maly@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Maly_Jan.pdf' },
      { id: 's2', name: 'Eva Nováková', email: 'eva.novakova@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Novakova_Eva.pdf' },
      { id: 's3', name: 'Tomáš Kováč', email: 'tomas.kovac@student.sk', gdprUploaded: false, gdprFileName: null },
      { id: 's4', name: 'Lucia Horváthová', email: 'lucia.horvathova@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Horvathova_Lucia.pdf' },
      { id: 's5', name: 'Martin Štefan', email: 'martin.stefan@student.sk', gdprUploaded: false, gdprFileName: null },
    ],
  },
  {
    id: 'cl2',
    name: '7.B — Programovanie',
    grade: '7. ročník',
    studentCount: 4,
    students: [
      { id: 's6', name: 'Anna Králiková', email: 'anna.kralikova@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Kralikova_Anna.pdf' },
      { id: 's7', name: 'Peter Bielik', email: 'peter.bielik@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Bielik_Peter.pdf' },
      { id: 's8', name: 'Zuzana Vlčková', email: 'zuzana.vlckova@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Vlckova_Zuzana.pdf' },
      { id: 's9', name: 'Dávid Ondrejka', email: 'david.ondrejka@student.sk', gdprUploaded: false, gdprFileName: null },
    ],
  },
  {
    id: 'cl3',
    name: '9.A — Robotika',
    grade: '9. ročník',
    studentCount: 3,
    students: [
      { id: 's10', name: 'Marek Tóth', email: 'marek.toth@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Toth_Marek.pdf' },
      { id: 's11', name: 'Simona Gáliková', email: 'simona.galikova@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Galikova_Simona.pdf' },
      { id: 's12', name: 'Jakub Varga', email: 'jakub.varga@student.sk', gdprUploaded: true, gdprFileName: 'GDPR_Varga_Jakub.pdf' },
    ],
  },
]

export default function MyClassroomsPage() {
  const [selectedClassroom, setSelectedClassroom] = useState<MockClassroom | null>(null)

  if (selectedClassroom) {
    const gdprCount = selectedClassroom.students.filter(s => s.gdprUploaded).length
    const allGdpr = gdprCount === selectedClassroom.students.length

    return (
      <div>
        <PageHeader title={selectedClassroom.name} description={`${selectedClassroom.grade} · ${selectedClassroom.studentCount} žiakov`} />
        <button
          onClick={() => setSelectedClassroom(null)}
          className="mb-4 inline-flex items-center gap-1 text-sm text-text-secondary hover:text-text"
        >
          <ArrowLeft size={16} /> Späť na triedy
        </button>

        {/* GDPR status banner */}
        <Card className={`mb-4 ${allGdpr ? 'border-success/30 bg-success-light/30' : 'border-warning/30 bg-warning-light/30'}`}>
          <div className="flex items-center gap-3">
            {allGdpr
              ? <CheckCircle2 size={20} className="text-success" />
              : <AlertCircle size={20} className="text-warning" />
            }
            <div>
              <p className="text-sm font-medium text-text">
                GDPR súhlasy: {gdprCount} z {selectedClassroom.students.length}
              </p>
              <p className="text-xs text-text-secondary">
                {allGdpr
                  ? 'Všetci žiaci majú nahraný GDPR súhlas.'
                  : 'Niektorí žiaci ešte nemajú nahraný GDPR súhlas.'}
              </p>
            </div>
          </div>
        </Card>

        {/* Invite student */}
        <Card className="mb-4">
          <h3 className="mb-3 font-semibold text-text flex items-center gap-2"><Mail size={16} /> Pozvať žiaka</h3>
          <div className="flex gap-2">
            <Input placeholder="email@student.sk" className="flex-1" />
            <Button><Mail size={16} /> Pozvať</Button>
          </div>
          <p className="mt-2 text-xs text-text-muted">Žiak dostane pozvánku na e-mail s odkazom na prihlásenie.</p>
        </Card>

        {/* Student list */}
        <Card>
          <h3 className="mb-4 font-semibold text-text">Žiaci ({selectedClassroom.students.length})</h3>
          <div className="space-y-2">
            {selectedClassroom.students.map(student => (
              <div key={student.id} className="flex items-center gap-3 rounded-lg border border-border p-3">
                <Avatar name={student.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-text">{student.name}</p>
                  <p className="text-xs text-text-muted">{student.email}</p>
                </div>

                {/* GDPR column */}
                <div className="flex items-center gap-2">
                  {student.gdprUploaded ? (
                    <div className="flex items-center gap-2">
                      <BadgePill variant="success">GDPR ✓</BadgePill>
                      <span className="hidden text-xs text-text-muted sm:block">{student.gdprFileName}</span>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <div className="flex items-center gap-1.5 rounded-lg border border-dashed border-warning px-3 py-1.5 text-xs font-medium text-warning hover:bg-warning-light transition-colors">
                        <Upload size={14} />
                        Nahrať GDPR
                      </div>
                      <input type="file" className="hidden" accept=".pdf,.jpg,.png" />
                    </label>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* GDPR template download */}
        <Card className="mt-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light">
              <FileText size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-text">Šablóna GDPR súhlasu</p>
              <p className="text-xs text-text-secondary">Stiahnite si šablónu, nechajte podpísať zákonným zástupcom a nahrajte späť.</p>
            </div>
            <Button variant="outline" size="sm">Stiahnuť šablónu</Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        title="Moje triedy"
        description="Spravujte triedy, žiakov a GDPR súhlasy."
        action={
          <Button><Plus size={16} /> Vytvoriť triedu</Button>
        }
      />

      <div className="space-y-3">
        {mockClassrooms.map(classroom => {
          const gdprCount = classroom.students.filter(s => s.gdprUploaded).length
          const allGdpr = gdprCount === classroom.students.length

          return (
            <Card
              key={classroom.id}
              hover
              onClick={() => setSelectedClassroom(classroom)}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-light">
                  <Users size={24} className="text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-text">{classroom.name}</h3>
                  <div className="mt-1 flex items-center gap-3 text-xs text-text-muted">
                    <span>{classroom.grade}</span>
                    <span>{classroom.studentCount} žiakov</span>
                    <BadgePill variant={allGdpr ? 'success' : 'warning'}>
                      GDPR {gdprCount}/{classroom.studentCount}
                    </BadgePill>
                  </div>
                </div>
                <ChevronRight size={18} className="text-text-muted" />
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
