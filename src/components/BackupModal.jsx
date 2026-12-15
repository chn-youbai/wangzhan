import React, { useRef, useState } from 'react'
import { Download, Upload, ShieldCheck, X } from 'lucide-react'
import { exportStateAsJson } from '../utils/storage'

export default function BackupModal({ userState, onImportState, onClose }) {
  const fileRef = useRef(null)
  const [msg, setMsg] = useState('')

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        if (!parsed || typeof parsed !== 'object' || !parsed.cardProgress) {
          setMsg('文件格式不对，请选择本网站导出的 JSON 备份文件。')
          return
        }
        if (parsed.practice !== undefined && (!parsed.practice || typeof parsed.practice !== 'object' || Array.isArray(parsed.practice))) {
          setMsg('实练记录格式不正确，未导入。')
          return
        }
        if (!window.confirm('导入会覆盖当前设备的学习记录，旧版备份不含实练记录。确认继续？')) return
        onImportState(parsed)
        setMsg('导入成功！所有历史刷卡进度、笔记和自建题目已恢复。')
      } catch {
        setMsg('读取失败，请确认文件是有效的 JSON。')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={20} color="var(--success)" />
            <h3 style={{ margin: 0, fontSize: '1.05rem' }}>本地学习记录备份</h3>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X size={16} />
          </button>
        </div>

        <div className="callout-box callout-note" style={{ marginBottom: 14 }}>
          <strong>换设备前请导出备份</strong>
          <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.84rem' }}>
            <li>内置题库随网站更新，个人进度不会自动同步到其他设备。</li>
            <li>你的实练记录、刷卡排期、错因标签、自思笔记与自录题目实时保存在本地浏览器中。</li>
            <li>换手机或清缓存前，点下方“导出备份”存一个 JSON 文件即可无损迁移。</li>
          </ul>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => exportStateAsJson(userState)}>
            <Download size={16} /> 导出 JSON 备份
          </button>
          <button className="btn btn-secondary" onClick={() => fileRef.current?.click()}>
            <Upload size={16} /> 导入恢复备份
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>

        {msg && (
          <div style={{ marginTop: 12, fontSize: '0.84rem', color: 'var(--accent)', fontWeight: 600 }}>
            {msg}
          </div>
        )}
      </div>
    </div>
  )
}
