-- Local interactive fallback only. No file writes.
on run argv
    set recommended to item 1 of argv
    set scopeName to item 2 of argv
    set modeNames to {"quick", "standard", "rigorous"}
    set descriptions to {"快速 quick · 局部修改与针对性检查", "标准 standard · 计划与验证", "严谨 rigorous · 分阶段验证与独立审查"}
    if recommended is not in modeNames then error "无效的推荐模式"
    if scopeName is "session" then
        set question to "选择本次工程模式（仅本会话）"
    else if scopeName is "project" then
        set question to "选择项目默认工程模式（保存到当前项目）"
    else
        error "无效的选择范围"
    end if
    set choices to {}
    set valuesByIndex to {}
    repeat with i from 1 to 3
        set modeName to item i of modeNames
        set optionLabel to item i of descriptions
        if modeName is recommended then
            set beginning of choices to "推荐 · " & optionLabel
            set beginning of valuesByIndex to modeName
        else
            set end of choices to optionLabel
            set end of valuesByIndex to modeName
        end if
    end repeat
    set picked to choose from list choices with title "工程模式" with prompt question OK button name "确定" cancel button name "取消" without multiple selections allowed
    if picked is false then return "cancelled"
    repeat with i from 1 to 3
        if (item i of choices) is (item 1 of picked) then return item i of valuesByIndex
    end repeat
    return "cancelled"
end run
