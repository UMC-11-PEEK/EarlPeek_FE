import { useState } from 'react';
import type { ReactNode } from 'react';
import {
  ColorAddButton,
  ColorSwatchButton,
  SelectionCheckbox,
  SelectionSlider,
  ToggleSwitch,
} from '@/shared/ui/selection-control';
import { FontOptionCard, SelectionChip, SelectionTag } from '@/shared/ui/selection-option';
import { SegmentedControl, SelectionTab, SelectionTabList } from '@/shared/ui/selection-tab';
import styles from './components-preview.module.css';

const statusTabs = [
  { value: 'published', label: '게시 중', count: 3 },
  { value: 'draft', label: '제작 중', count: 3 },
] as const;

const artworkTypes = [
  { value: 'flat', label: '평면 작품' },
  { value: 'sculpture', label: '입체 작품' },
] as const;

const editorModes = [
  { value: 'decorate', label: '꾸미기' },
  { value: 'movement', label: '움직임' },
] as const;

interface SelectionExampleProps {
  label: string;
  children: ReactNode;
}

function SelectionExample({ label, children }: SelectionExampleProps) {
  return (
    <figure className={styles.example}>
      <div className={styles.demoItems}>{children}</div>
      <figcaption className="type-pretendard-b3-medium">{label}</figcaption>
    </figure>
  );
}

export function SelectionPreviewSection() {
  const [status, setStatus] = useState<'published' | 'draft'>('published');
  const [artworkType, setArtworkType] = useState<'flat' | 'sculpture'>('flat');
  const [editorMode, setEditorMode] = useState<'decorate' | 'movement'>('decorate');
  const [isTitleSelected, setIsTitleSelected] = useState(true);
  const [isMessageSelected, setIsMessageSelected] = useState(false);
  const [font, setFont] = useState<'gothic' | 'serif'>('gothic');
  const [color, setColor] = useState('#f03e00');
  const [hasExtraColor, setHasExtraColor] = useState(false);
  const [sliderValue, setSliderValue] = useState(28);
  const [isRatioSelected, setIsRatioSelected] = useState(false);

  return (
    <section id="selection" className={styles.section} aria-labelledby="selection-heading">
      <h2 id="selection-heading" className="type-pretendard-h5-semibold">
        선택
      </h2>
      <div className={styles.row}>
        <SelectionExample label="탭 목록">
          <SelectionTabList
            items={statusTabs}
            value={status}
            onChange={setStatus}
            ariaLabel="작품 게시 상태"
          />
        </SelectionExample>
        <SelectionExample label="비활성 탭">
          <div role="tablist" aria-label="비활성 상태 예시">
            <SelectionTab disabled count={3}>
              제작 중
            </SelectionTab>
          </div>
        </SelectionExample>
        <SelectionExample label="선택 바">
          <SegmentedControl
            options={artworkTypes}
            value={artworkType}
            onChange={setArtworkType}
            ariaLabel="작품 유형"
          />
        </SelectionExample>
        <SelectionExample label="상단 선택 바">
          <SegmentedControl
            options={editorModes}
            value={editorMode}
            onChange={setEditorMode}
            size="top"
            ariaLabel="편집 모드"
          />
        </SelectionExample>
        <SelectionExample label="선택 칩">
          <SelectionChip
            isSelected={isTitleSelected}
            onClick={() => setIsTitleSelected((isSelected) => !isSelected)}
          >
            전시명
          </SelectionChip>
          <SelectionChip
            isSelected={isMessageSelected}
            onClick={() => setIsMessageSelected((isSelected) => !isSelected)}
          >
            메시지
          </SelectionChip>
        </SelectionExample>
        <SelectionExample label="글꼴 카드">
          <FontOptionCard
            label="고딕"
            isSelected={font === 'gothic'}
            onClick={() => setFont('gothic')}
          />
          <FontOptionCard
            label="명조"
            fontStyle="serif"
            isSelected={font === 'serif'}
            onClick={() => setFont('serif')}
          />
        </SelectionExample>
      </div>
      <div className={styles.row}>
        <SelectionExample label="원형 체크">
          <SelectionCheckbox defaultIsChecked aria-label="선택된 체크" />
          <SelectionCheckbox aria-label="기본 체크" />
        </SelectionExample>
        <SelectionExample label="스위치">
          <ToggleSwitch defaultIsChecked aria-label="켜짐 상태 스위치" />
          <ToggleSwitch aria-label="꺼짐 상태 스위치" />
        </SelectionExample>
        <SelectionExample label="색 선택 및 추가">
          <ColorSwatchButton
            color="#f03e00"
            label="주황색"
            isSelected={color === '#f03e00'}
            onClick={() => setColor('#f03e00')}
          />
          {hasExtraColor && (
            <ColorSwatchButton
              color="var(--color-tag-recommended)"
              label="보라색"
              isSelected={color === 'var(--color-tag-recommended)'}
              onClick={() => setColor('var(--color-tag-recommended)')}
            />
          )}
          <ColorAddButton
            disabled={hasExtraColor}
            onClick={() => {
              setHasExtraColor(true);
              setColor('var(--color-tag-recommended)');
            }}
          />
        </SelectionExample>
        <SelectionExample label="슬라이더">
          <SelectionSlider value={sliderValue} onValueChange={setSliderValue} />
          <output className="type-pretendard-b4-regular">{sliderValue}</output>
        </SelectionExample>
        <SelectionExample label="비율 및 추천 태그">
          <SelectionTag
            variant="ratio"
            isSelected={isRatioSelected}
            onClick={() => setIsRatioSelected((isSelected) => !isSelected)}
          >
            4:5 세로
          </SelectionTag>
          <SelectionTag variant="recommend">추천</SelectionTag>
        </SelectionExample>
      </div>
    </section>
  );
}
